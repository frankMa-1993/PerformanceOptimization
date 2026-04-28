# E2E 测试报告模板说明

本仓库使用 Playwright 内置 **HTML Report** 与 **JUnit XML**，无需手写静态 HTML 模板；以下内容约定「报告中必须具备的诊断信息」，便于复盘。

## HTML 报告（`playwright-report/`）

本地查看：

```bash
npm run test:e2e:report
```

必备章节（Playwright 默认已包含）：

1. **执行环境**：浏览器（Chromium）、操作系统、并行度、`shard`（若在 CI 中使用）。
2. **总耗时与各用例耗时**：识别慢用例。
3. **失败用例**：错误栈、**截图**、**trace.zip**（需 `trace: retain-on-failure`）。
4. **重试次数**：CI 中 `retries: 2` 时的 attempts。

CI：通过 GitHub Actions **Artifacts** 下载 `playwright-report-pr-*` 或 `playwright-report-*-shard-*`。

## JUnit（`test-results/junit.xml`）

用于与其它平台（Azure DevOps、Jenkins xUnit、自定义看板）集成；字段遵循标准 JUnit schema。

## GitHub Checks

Pull Request 页面展示 **`E2E`** workflow 结论；合并前以此作为质量门禁之一。
