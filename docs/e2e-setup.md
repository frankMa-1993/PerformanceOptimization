# E2E 环境搭建（本地与 CI）

## 前置条件

- **Node.js**：建议使用 **18+**（与 GitHub Actions 中 Node 20 对齐；仓库 `engines` 仍为 `>=14`，但运行 Playwright 1.59 建议新版本 Node）。
- **操作系统**：macOS / Linux / Windows（WSL 推荐）。

## 一次性安装

```bash
cd /path/to/性能优化
npm install
npx playwright install chromium
# 如需本机调试 WebKit/Firefox（本仓库 CI 仅用 Chromium）
# npx playwright install
```

首次克隆若浏览器二进制缺失，运行：

```bash
npx playwright install chromium --force
```

## 本地运行（自建静态站点）

与 CI 同源：**先构建（默认启用 `E2E_LITE` 小包），再跑 Playwright**。

```bash
npm run build:e2e
npm run test:e2e              # smoke + regression 全部
npm run test:e2e:smoke        # 仅 PR 级 smoke
```

Windows（cmd）可在构建前手动设置环境变量：`set E2E_LITE=1` 后执行 `npm run build`，或使用 PowerShell：`$env:E2E_LITE=1; npm run build`。

本地调试：

```bash
PWDEBUG=1 npm run test:e2e:smoke
npm run test:e2e:report       # 查看最近一次 HTML 报告
```

### 环境变量

| 变量 | 说明 |
|------|------|
| `E2E_LITE` | 构建期注入：`1` 时列表 **200** 行（见 `webpack.config.js`）；默认演示为 **10000** 行 |
| `CI` | `playwright.config.ts` 中开启 `retries`、`forbidOnly` |
| `E2E_PORT` | 静态服务端口，默认 `4173` |
| `E2E_BASE_URL` | 覆盖 `baseURL`（默认 `http://127.0.0.1:${E2E_PORT}`） |
| `E2E_SKIP_WEBSERVER` | `1` 时不启动本地 `serve`，用于探测已部署 URL |

### 对接已部署站点（云端手动）

```bash
export E2E_SKIP_WEBSERVER=1
export E2E_BASE_URL=https://your-deploy.example.com
npm run test:e2e:smoke
```

若线上为完整 **10000** 行列表，首屏可能较慢，可适当放宽单测超时或在预发环境使用 `E2E_LITE=1` 构建产物。

## GitHub Actions（云端）

- 工作流：[`.github/workflows/e2e.yml`](../.github/workflows/e2e.yml)
  - **Pull Request**：仅 `--project=smoke`
  - **push `main`/`master`**：`--shard=1/2` 与 `2/2` 并行跑全量
- 部署后冒烟：[`.github/workflows/e2e-deploy-smoke.yml`](../.github/workflows/e2e-deploy-smoke.yml)（`workflow_dispatch`，填写 `base_url`）

### 可选：Slack 失败通知

在仓库 **Settings → Secrets and variables → Actions** 中新增 `SLACK_WEBHOOK_URL`（Incoming Webhook）。工作流仅在步骤失败且密钥存在时 POST 摘要链接。

### 分支保护（建议）

在 **Settings → Rules → Branch protection** 中为 `main` 勾选 **Require status checks**，勾选 **`E2E Smoke (PR)`**（或合并名称），确保 PR 合并前 smoke 通过。
