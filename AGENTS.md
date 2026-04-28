# AGENTS.md — vue2-webpack4-perf-antipattern-demo

> 本文件面向 AI 编程助手。阅读前请确认：本项目是**故意制造性能问题**的学习用脚手架，所有劣化代码均为需求的一部分。

---

## 项目概述

本项目是一个用于学习和演示前端性能优化的 Vue 2 + Webpack 4 脚手架。
它的核心定位是**性能反例实验室**：从一个极端劣化的基准状态出发，逐步对比和验证各种优化手段的效果。

因此，源代码中充满了刻意编写的反模式（anti-patterns）。在未经明确指令的情况下，**不要擅自"修复"这些性能问题**，否则将破坏项目的教学目的。

- **名称**: vue2-webpack4-perf-antipattern-demo
- **版本**: 1.0.0
- **语言**: 中文（注释、文档、UI 文本均以中文为主）
- **Node 要求**: >= 14

---

## 技术栈

| 依赖 | 版本 | 说明 |
|------|------|------|
| Vue | 2.6.14 | 选项式 API（Options API） |
| webpack | 4.46.0 | 构建工具，已显式关闭所有现代优化 |
| @babel/core | ^7.23.0 | Babel 转译 |
| lodash | ^4.17.21 | 全量引入，未做按需加载 |
| moment | ^2.29.4 | 全量引入，包含所有 locale |
| lighthouse | ^9.6.8 | 性能审计工具 |

---

## 目录结构

```
.
├── public/
│   └── index.html               # HTML 模板（注入点 #app）
├── src/
│   ├── main.js                  # 单入口文件：同步阻塞 + 全量第三方库引入
│   ├── App.vue                  # 根组件：低效算法 + 频繁 DOM 操作
│   └── components/
│       └── BigList.vue          # 万条列表：无虚拟列表 + 大量监听器
├── e2e/
│   ├── fixtures.ts              # Playwright：远程图路由 mock
│   ├── smoke.spec.ts            # @smoke
│   └── regression.spec.ts       # @regression
├── scripts/
│   └── run-lighthouse.js        # Lighthouse 自动化脚本
├── docs/
│   └── lighthouse-final-screenshot.png  # 性能报告截图
├── dist/                        # 构建产物（webpack 输出）
├── playwright.config.ts         # Playwright / CI 同源配置
├── webpack.config.js            # webpack 配置（optimization 全部关闭）
├── .babelrc                     # Babel 配置（CommonJS + IE11 目标）
├── package.json
└── README.md                    # 面向人类开发者的详细说明
```

---

## 构建与开发命令

所有命令均通过 `npm run <script>` 执行：

| 命令 | 作用 | 备注 |
|------|------|------|
| `npm install` | 安装依赖 | - |
| `npm run dev` | 启动 webpack-dev-server | 默认监听 `0.0.0.0:8083`，热更新开启 |
| `npm run build` | 生产构建 | 输出至 `dist/`；实际仍为 development 模式的无优化大包 |
| `npm run lighthouse` | 运行 Lighthouse 性能审计 | 需先确保本地服务已在 8080/8083 端口运行 |

**Lighthouse 脚本细节**:
- 默认扫描 `http://127.0.0.1:8080/`，可通过环境变量 `LH_URL` 覆盖
- 输出文件：`lighthouse-report.report.html` 与 `lighthouse-report.report.json`
- 使用 desktop 预设、headless Chrome

---

## 代码组织与模块划分

本项目采用极简的单页应用结构，没有路由层、状态管理层或 API 层。

### 入口 (`src/main.js`)
- 同步引入完整的 `lodash` 和 `moment`
- 包含一段故意的同步阻塞代码（默认空转约 5.2 秒），用于强行推迟 FCP
- 可通过 `window.__ENTRY_SYNC_BLOCK_MS` 在浏览器控制台动态调整阻塞时长

### 根组件 (`src/App.vue`)
- 模板区：首屏放置多张未优化的大体积远程原图（Wikimedia）
- `mounted` 钩子：执行三重嵌套循环同步计算、逐条 DOM 操作（不使用 DocumentFragment）
- 向子组件 `BigList` 传递 10,000 行数据

### 列表组件 (`src/components/BigList.vue`)
- 一次性渲染全部 10,000 条 DOM，无虚拟列表、无分页
- `cheapHash` 方法：在渲染路径中执行 O(n²) 字符串运算
- 挂载 120 组 scroll 监听器，每组附带双重循环计算
- 滚动时强制同步布局（读写 `scrollHeight` / `offsetHeight` 并修改样式）

---

## 代码风格与约定

### 语言
- 所有注释、文档、变量命名中的中文内容均使用简体中文。
- 代码中的字符串和 UI 文本也使用中文。

### Vue 组件风格
- 使用 Vue 2 经典选项式 API（`data` / `mounted` / `methods`）
- 单文件组件（SFC）：`<template>` + `<script>` + `<style>`（或 `<style scoped>`）
- 不使用 TypeScript、Composition API、`<script setup>` 等现代语法

### JavaScript 风格
- ES6 模块语法（`import` / `export`）
- 使用 `const` / `let`，不使用 `var`
- 自增使用 `+= 1` 而非 `++`
- 函数使用箭头函数或传统函数表达式均可

### 刻意保留的反模式（请勿擅自修改）
以下内容是项目的核心教学素材，**AI 助手在未经用户明确要求前，不应主动优化或删除**：

1. **构建层劣化**
   - 单文件 `bundle.js`（无代码分割）
   - `sideEffects: true`，无 Tree Shaking
   - `mode: 'development'` + `optimization.minimize: false`
   - `concatenateModules: false`、`usedExports: false` 等全部关闭

2. **运行时劣化**
   - 入口 `while` 循环同步阻塞
   - `mounted` 中三重嵌套循环计算
   - 逐条 `appendChild` / `removeChild`

3. **列表劣化**
   - 10,000 条真实 DOM 节点
   - 120 组 scroll 监听器（`passive: false`）
   - 模板中调用高复杂度 `cheapHash`
   - 滚动时强制同步布局

4. **网络层劣化**
   - 使用数 MB 级别的远程原图
   - `loading="eager"` 禁止懒加载
   - `devServer.compress: false`

---

## 测试策略

### E2E（Playwright）

- 目录：`e2e/`；配置：`playwright.config.ts`；远程大图/Picsum 在 [`e2e/fixtures.ts`](e2e/fixtures.ts) 中路由 mock。
- **CI**：`.github/workflows/e2e.yml`（PR 跑 `@smoke`，`main`/`master` push 跑全量并 **shard**）；可选 Slack：`SLACK_WEBHOOK_URL`。
- **构建开关**：`E2E_LITE=1`（`npm run build:e2e`）时在 [`webpack.config.js`](webpack.config.js) 注入较小列表行数，便于流水线时限内完成；默认仍为教学用大体量列表。
- **覆盖率 KPI**：采用场景矩阵 ≥80%，见 [`docs/e2e-scenarios.md`](docs/e2e-scenarios.md)。
- **文档**：[`docs/e2e-setup.md`](docs/e2e-setup.md)、[`docs/e2e-maintenance.md`](docs/e2e-maintenance.md)。

### 性能基准（Lighthouse）

- 使用 `npm run lighthouse` 生成 Lighthouse 报告；关注 FCP、LCP、TBT、CLS、bundle 体积。
- 截图存档于 `docs/lighthouse-final-screenshot.png`。

本项目仍**不包含单元测试框架**（如 Jest）；若引入请先与用户确认。

---

## 部署说明

- 构建产物为纯静态文件，位于 `dist/` 目录。
- `dist/index.html` 由 `html-webpack-plugin` 自动生成并注入拆分后的入口脚本。
- CI：`GitHub Actions` E2E 工作流见 `.github/workflows/e2e.yml`。
- 可直接将 `dist/` 内容部署到任意静态托管服务（Nginx、GitHub Pages、Vercel 等）。

---

## 安全注意事项

- **本项目不是生产代码**，请勿将其直接用于生产环境。
- 代码中没有任何认证、授权、输入校验或敏感数据处理逻辑。
- 远程图片使用了 Wikimedia 和 Picsum 的公开 URL，不存在隐私泄露风险，但在某些网络环境下可能无法访问。
- Lighthouse 脚本调用本地 Chrome 进程，使用 `--no-sandbox` 等 flag，仅在本地可信环境运行。

---

## 给 AI 助手的特别提醒

1. **不要主动优化性能**：如果你看到三重循环、全量引入 lodash、10,000 条 DOM 等代码，请先确认用户是否要求进行优化。这些劣化是项目的设计需求。
2. **不要升级到 Vue 3 / webpack 5**：当前技术栈是教学基准的一部分，升级将破坏对比实验的可复现性。
3. **保持中文注释风格**：新增或修改的注释请继续使用简体中文。
4. **README.md 已很完善**：面向人类开发者的详细说明已在 README.md 中提供。AGENTS.md 侧重于机器可读的项目上下文和工作流指引。
