/**
 * 简讯 PWA - 主逻辑
 * 包含新闻数据生成、渲染、Service Worker 注册、网络状态监听
 */

// 模拟新闻标题池
const TITLE_POOL = [
  '人工智能在医疗领域的突破与应用',
  '新能源汽车市场迎来爆发式增长',
  '国产操作系统生态建设再提速',
  'WebAssembly 让浏览器性能逼近原生',
  '前端工程化实践：从 Webpack 到 Vite',
  'SpaceX 星舰完成第四次轨道试飞',
  '深度解析：Service Worker 缓存策略',
  '5G 网络覆盖率达到新里程碑',
  'TypeScript 5.0 新特性全面解读',
  '量子计算原型机取得重大进展',
  '苹果发布新一代混合现实头显',
  '开源社区年度报告：中国开发者贡献度上升',
  '边缘计算如何改变物联网架构',
  'CSS Container Queries 实战指南',
  '全球芯片供应链迎来新格局'
];

// 模拟摘要池
const SUMMARY_POOL = [
  '近年来，该技术在多个垂直领域展现出巨大潜力，专家预测未来五年将迎来大规模商用...',
  '市场数据显示，本季度销量同比增长超过120%，消费者接受度远超预期...',
  '这一进展标志着国产基础软件在关键领域取得重要突破，生态伙伴持续增加...',
  '通过全新的字节码格式，Web 应用在复杂计算场景下的性能得到数量级提升...',
  '迁移过程中需要关注的配置差异、插件兼容性以及构建速度对比实测...',
  '本次试飞成功验证了多项关键技术，为未来的载人火星任务奠定基础...',
  'CacheFirst、NetworkFirst、StaleWhileRevalidate 三种策略的适用场景与代码实现...',
  '截至目前，全国主要城市核心区已实现全覆盖，用户体验显著提升...',
  '装饰器、const 类型参数、更智能的类型推断等特性让开发体验再上一层楼...',
  '研究团队实现了更高保真度的量子比特操控，错误率降至历史新低...',
  '设备搭载自研芯片，支持手势追踪与眼动追踪，售价3499美元起...',
  'GitHub 数据显示，中国开发者在开源项目中的 PR 提交量已位居全球第二...',
  '通过在靠近数据源的位置处理计算任务，大幅降低延迟与带宽成本...',
  '告别仅依赖视口宽度的响应式设计，组件级自适应成为新的最佳实践...',
  '多家头部企业宣布扩产计划，行业分析师认为供需平衡有望在明年恢复...'
];

// 分类标签
const CATEGORIES = ['科技', '财经', '互联网', '汽车', '太空', '开源', '前端', '通信', '硬件'];

// 生成随机整数
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// 生成模拟新闻数据
function generateNews(count = 8) {
  const news = [];
  const usedIndices = new Set();

  for (let i = 0; i < count; i += 1) {
    let idx;
    do {
      idx = randInt(0, TITLE_POOL.length - 1);
    } while (usedIndices.has(idx) && usedIndices.size < TITLE_POOL.length);

    usedIndices.add(idx);

    const date = new Date();
    date.setHours(date.getHours() - randInt(1, 48));

    news.push({
      id: Date.now() + i,
      title: TITLE_POOL[idx],
      summary: SUMMARY_POOL[idx],
      category: CATEGORIES[randInt(0, CATEGORIES.length - 1)],
      time: date.toLocaleString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      hot: randInt(1, 100) > 70 // 30% 概率为热点
    });
  }

  return news;
}

// 渲染新闻列表
function renderNews(newsList) {
  const container = document.getElementById('newsContainer');

  if (!newsList || newsList.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="icon">📭</div>
        <p>暂无新闻，点击上方按钮刷新</p>
      </div>
    `;
    return;
  }

  container.innerHTML = newsList.map(item => `
    <article class="news-card">
      <div class="meta">
        <span class="tag">${item.category}</span>
        <span>${item.time}</span>
        ${item.hot ? '<span>🔥 热点</span>' : ''}
      </div>
      <h2>${item.title}</h2>
      <p>${item.summary}</p>
    </article>
  `).join('');
}

// 保存到本地存储（用于离线时读取）
function saveToCache(news) {
  try {
    localStorage.setItem('pwa_news_cache', JSON.stringify(news));
    localStorage.setItem('pwa_news_cache_time', Date.now().toString());
  } catch (e) {
    console.warn('本地存储写入失败:', e);
  }
}

// 从本地存储读取
function loadFromCache() {
  try {
    const data = localStorage.getItem('pwa_news_cache');
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.warn('本地存储读取失败:', e);
    return null;
  }
}

// 刷新新闻
function refreshNews() {
  const news = generateNews(8);
  renderNews(news);
  saveToCache(news);
}

// 更新网络状态显示
function updateNetworkStatus() {
  const badge = document.getElementById('networkStatus');
  const isOnline = navigator.onLine;

  if (isOnline) {
    badge.textContent = '在线';
    badge.className = 'badge online';
    hideOfflineBar();
  } else {
    badge.textContent = '离线';
    badge.className = 'badge offline';
    showOfflineBar();
  }
}

// 显示/隐藏离线提示
function showOfflineBar() {
  let bar = document.getElementById('offlineBar');
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'offlineBar';
    bar.className = 'offline-bar';
    bar.textContent = '📴 当前处于离线模式，显示缓存内容';
    document.body.appendChild(bar);
  }
  requestAnimationFrame(() => bar.classList.add('show'));
}

function hideOfflineBar() {
  const bar = document.getElementById('offlineBar');
  if (bar) bar.classList.remove('show');
}

// 注册 Service Worker
async function registerSW() {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('sw.js');
      console.log('Service Worker 注册成功:', registration.scope);
    } catch (err) {
      console.error('Service Worker 注册失败:', err);
    }
  } else {
    console.log('当前浏览器不支持 Service Worker');
  }
}

// 初始化
function init() {
  // 先尝试读取缓存，确保离线时能立即显示
  const cached = loadFromCache();
  if (cached) {
    renderNews(cached);
  } else {
    refreshNews();
  }

  // 绑定刷新按钮
  document.getElementById('refreshBtn').addEventListener('click', refreshNews);

  // 监听网络状态变化
  window.addEventListener('online', updateNetworkStatus);
  window.addEventListener('offline', updateNetworkStatus);
  updateNetworkStatus();

  // 注册 Service Worker
  registerSW();
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
