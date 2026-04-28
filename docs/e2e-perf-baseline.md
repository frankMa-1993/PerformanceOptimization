# E2E 性能基线（单次流水线预算 ≤ 5 分钟）

## 口径

- **对象**：GitHub Actions `ubuntu-latest`，Node 20，`npm ci` + `npm run build:e2e` + `npx playwright install --with-deps chromium` + 测试执行。
- **目标**：默认配置下 **P95 总时长 ≤ 5 分钟**（依赖缓存命中与 Runner 负载；若有漂移以 Actions 日志为准）。
- **本地参考**：Apple Silicon，浏览器已通过 `npx playwright install chromium --force` 安装后，`npm run build:e2e && CI=1 npx playwright test` 全量 **约 7～15 秒**（不含首次浏览器下载）。

## 优化手段（已实现）

| 手段 | 说明 |
|------|------|
| `E2E_LITE=1` | 构建产物列表 **200** 行，显著缩短挂载与滚动路径耗时 |
| 路由 mock | [`e2e/fixtures.ts`](../e2e/fixtures.ts) 替换 Wikimedia / Picsum，避免外网抖动 |
| PR 仅 smoke | `.github/workflows/e2e.yml` 中 PR job 使用 `--project=smoke` |
| 主分支分片 | `push` 使用 `--shard=1/2` 与 `2/2` 并行 |
| 远程图 preload | 已移除错误的 `/bundle.js` preload（见 `public/index.html`），减少无效 404 |

## 回归记录（手动更新）

| 日期 | 场景 | 备注 |
|------|------|------|
| 2026-04-28 | 本地全量 8 例 ~9s | 含 webServer + Chromium |

建议在重大依赖升级或 Workflow 变更后，在 Actions 中查看 **合计耗时** 并更新上表。
