# E2E 场景矩阵（覆盖率）

**覆盖率定义**：见 [e2e-kpi.md](./e2e-kpi.md)。本表统计 **场景自动化占比**。

| 编号 | 场景描述 | 优先级 | 自动化 | 对应用例 |
|------|----------|--------|--------|----------|
| S01 | 首页挂载并展示标题文案 | P0 | 是 | `e2e/smoke.spec.ts` @smoke |
| S02 | 列表/BigList 区域出现且工具栏展示条数 | P0 | 是 | `e2e/smoke.spec.ts` @smoke |
| S03 | Meta 时间行格式正确 | P1 | 是 | `e2e/smoke.spec.ts` @smoke |
| S04 | 工具栏按钮可点击 | P1 | 是 | `e2e/regression.spec.ts` @regression |
| S05 | 列表行「处理 / 详情」按钮可点击 | P1 | 是 | `e2e/regression.spec.ts` @regression |
| S06 | 列表容器可滚动，首行数据稳定 | P1 | 是 | `e2e/regression.spec.ts` @regression |
| S07 | Hero 首图加载完成（远程图由 Playwright mock） | P1 | 是 | `e2e/regression.spec.ts` @regression |
| S08 | 工具栏展示条数与 DOM 行数一致 | P1 | 是 | `e2e/regression.spec.ts` @regression |
| S09 | 列表加载过渡文案闪现行为 | P2 | 否（易碎/非功能） | 人工 / 可选录屏 |
| S10 | 滚动帧率或 TBT 类性能门槛 | P2 | 否 | 使用 Lighthouse / 专项压测 |

**计划场景数**：10  
**已自动化**：8  
**场景覆盖率**：**80%**

新增场景时：先在本表追加一行，再补充 `e2e/*.spec.ts` 并打上 `@smoke` 或 `@regression` 标签。
