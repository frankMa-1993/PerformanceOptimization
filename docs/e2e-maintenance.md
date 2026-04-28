# E2E 维护指南

## 目录约定

| 路径 | 用途 |
|------|------|
| [`playwright.config.ts`](../playwright.config.ts) | 超时、`baseURL`、`webServer`、reporter、`projects`（smoke / regression） |
| [`e2e/fixtures.ts`](../e2e/fixtures.ts) | 远程大图/Picsum **路由 mock**，所有用例应 `import { test } from './fixtures'` |
| [`e2e/smoke.spec.ts`](../e2e/smoke.spec.ts) | PR 门禁：`{ tag: '@smoke' }` |
| [`e2e/regression.spec.ts`](../e2e/regression.spec.ts) | 合并后主分支或全量：`{ tag: '@regression' }` |

## 新增一条用例

1. 在 [`docs/e2e-scenarios.md`](./e2e-scenarios.md) 增加一行（更新覆盖率分子/分母）。
2. 在对应 `*.spec.ts` 中添加 `test(..., { tag: '@smoke' | '@regression' }, ...)`。
3. **断言**：优先角色/文案/可见性；避免依赖远程 Wikimedia 真实像素。
4. 本地执行 `npm run build:e2e && npm run test:e2e`。

## Flake（不稳定）排查

1. 打开 HTML 报告或 `playwright-report`，查看 **trace / screenshot / video**。
2. 确认 [`fixtures.ts`](../e2e/fixtures.ts) 是否覆盖了新域名图片请求。
3. 本地 `PWDEBUG=1` 单步；CI 上可提高 `expect.timeout`（谨慎）。
4. 若列表过大导致超时：CI 已默认 **`npm run build:e2e`**（`E2E_LITE=1`）；不要在教学分支擅自删掉劣化逻辑。

## 性能预算

单次流水线耗时目标见 [e2e-perf-baseline.md](./e2e-perf-baseline.md)。若新增用例显著拉长耗时：

- 将非门禁用例标为 `@regression`，PR 仍只跑 `@smoke`；
- 或为 CI 增加 shard 矩阵（`.github/workflows/e2e.yml` 中 `matrix.shard`）。

## 升级 Playwright

```bash
npm install -D @playwright/test@latest
npx playwright install chromium
```

提交 lockfile，并在 CI 观察首轮缓存失效后的耗时。
