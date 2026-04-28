# Vue 2.6 + Webpack 4 性能反例实验室

> 本项目是一个**故意制造性能问题**的前端脚手架，用于学习和演示如何从极端劣化状态逐步优化到生产可用水平。
>
> ⚠️ 代码中充满刻意编写的反模式，**切勿直接用于生产环境**。

---

## 技术栈

| 依赖 | 版本 | 说明 |
|------|------|------|
| Vue | 2.6.14 | 经典选项式 API |
| webpack | 4.46.0 | 构建工具（关闭所有现代优化） |
| lodash | 4.17.21 | 全量引入，未做按需加载 |
| moment | 2.29.4 | 全量引入，包含所有 locale 文件 |

---

## 项目结构

```
.
├── public/index.html          # HTML 模板
├── src/
│   ├── main.js                # 入口：同步阻塞 + 全量第三方库引入
│   ├── App.vue                # 根组件：低效算法 + DOM 频繁操作
│   └── components/
│       └── BigList.vue        # 万条数据列表：无虚拟列表 + 大量监听器
├── scripts/
│   └── run-lighthouse.js      # Lighthouse 自动化测试脚本
├── docs/
│   └── lighthouse-final-screenshot.png  # 性能报告截图
├── webpack.config.js          # webpack 配置（optimization 全关）
├── .babelrc                   # Babel 配置（转译为 CommonJS + IE11）
└── package.json
```

---

## 刻意设计的性能问题

### 1. 构建层劣化

- **无代码分割**：单文件 `bundle.js`（~4.25 MiB）
- **无 Tree Shaking**：`sideEffects: true`，全量打包 lodash + moment
- **无压缩**：`mode: development` + `optimization.minimize: false`
- **无作用域提升**：`concatenateModules: false`

### 2. 运行时劣化

- **入口同步阻塞**：`main.js` 中通过 `while` 循环空转 ~5.2 秒，强行推迟 FCP
- **mounted 主线程阻塞**：`App.vue` 中执行三重嵌套循环（900×120×120 次运算）
- **DOM 频繁操作**：逐条 `appendChild` / `removeChild`，不使用 `DocumentFragment`

### 3. 大数据列表劣化

- **一次性渲染 10,000 条 DOM**：无虚拟列表、无分页
- **滚动监听器爆炸**：挂载 120 组 scroll 监听器，每组附带 40×40 双重循环
- **渲染路径计算密集**：`cheapHash` 方法在模板中执行 O(n²) 字符串运算
- **强制同步布局**：滚动时读写 `scrollHeight`、`offsetHeight` 并修改样式

### 4. 网络层劣化

- **大体积未压缩图片**：使用 Wikimedia 原图（数 MB 级别）作为首屏素材
- **图片 eager 加载**：`loading="eager"` 禁止浏览器延迟加载优化
- **无 HTTP 压缩**：`devServer.compress: false`

---

## 快速开始

### 安装依赖

```bash
npm install
```

### 本地开发

```bash
npm run dev
```

服务默认运行在 http://localhost:8083

### 生产构建

```bash
npm run build
```

产物输出至 `dist/` 目录。

### E2E 端到端测试（Playwright）

本地：安装浏览器一次 `npx playwright install chromium`，然后：

```bash
npm run build:e2e
npm run test:e2e              # smoke + regression
npm run test:e2e:smoke        # 仅门禁 smoke
```

详细说明、云端 CI、部署探测与环境变量见 **[docs/e2e-setup.md](./docs/e2e-setup.md)**；场景覆盖率矩阵见 **[docs/e2e-scenarios.md](./docs/e2e-scenarios.md)**；维护说明见 **[docs/e2e-maintenance.md](./docs/e2e-maintenance.md)**。

GitHub Actions：`.github/workflows/e2e.yml`（PR / main）、`.github/workflows/e2e-deploy-smoke.yml`（对已部署 URL 手工触发 smoke）。

### 性能测试

```bash
npm run lighthouse
```

脚本会启动本地服务并运行 Lighthouse，生成 `lighthouse-report.report.json` 与 `lighthouse-report.report.html`。

---

## 性能基准（劣化状态）

| 指标 | 数值 | 评分 |
|------|------|------|
| First Contentful Paint (FCP) | **~10.7 s** | 0 |
| Largest Contentful Paint (LCP) | **> 8 s** | 0 |
| bundle.js 体积 | **~4.25 MiB** | - |
| 首屏 DOM 节点数 | **> 10,000** | - |

> 截图见 `docs/lighthouse-final-screenshot.png`

---

## 后续优化学习路线建议

1. **构建优化**
   - 启用 `optimization.splitChunks` 拆包
   - 使用 `lodash-es` + `babel-plugin-lodash` 按需引入
   - 替换 moment 为 dayjs（或按需加载 locale）
   - 开启 `mode: production` + `minimize: true`

2. **运行时优化**
   - 移除入口同步阻塞代码
   - 将大数据生成逻辑移至 Web Worker
   - 使用 `requestIdleCallback` / `setTimeout` 分片执行

3. **列表优化**
   - 引入虚拟滚动（如 `vue-virtual-scroller`）
   - 滚动节流/防抖 + Intersection Observer
   - 事件委托，减少监听器数量

4. **网络优化**
   - 图片压缩、WebP 格式、响应式图片 `srcset`
   - 懒加载 `loading="lazy"`
   - 启用 gzip / brotli 压缩

---

## 许可证

MIT（仅用于学习交流）
