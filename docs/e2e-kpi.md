# E2E 指标与评审结论

本仓库 **E2E「覆盖率不低于 80%」** 采用 **场景矩阵覆盖率**，不采用前端代码行覆盖率（Istanbul）作为默认 KPI。

| 指标 | 定义 | 验收方式 |
|------|------|----------|
| 覆盖率 | `已自动化场景数 / 计划场景总数` | 见 [e2e-scenarios.md](./e2e-scenarios.md)，需 ≥ 80% |
| 单次 CI 完整 E2E | 含依赖安装、构建、启动静态站、执行用例（含分片合计或单 Job） | 目标 **P95 ≤ 5 分钟**，详见 [e2e-perf-baseline.md](./e2e-perf-baseline.md) |

## E2E_LITE（列表数据量）

为在 CI 内满足时间与稳定性，构建时可设置 **`E2E_LITE=1`**（通过 Webpack `DefinePlugin` 注入），列表行数由 10000 降为 **200**，远程图片仍由 Playwright 路由 mock。**默认与不设置该变量时仍为完整教学演示行为**。详见 `webpack.config.js` 与 `src/App.vue`。
