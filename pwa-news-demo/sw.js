/**
 * Service Worker
 * 负责缓存核心资源，提供离线访问能力
 */

const CACHE_NAME = 'jianxun-news-v1';
const STATIC_ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './icons/icon-192x192.svg',
  './icons/icon-512x512.svg'
];

// 安装阶段：缓存核心静态资源
self.addEventListener('install', (event) => {
  console.log('[SW] 安装中...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] 缓存核心资源');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => self.skipWaiting())
      .catch((err) => console.error('[SW] 缓存失败:', err))
  );
});

// 激活阶段：清理旧缓存
self.addEventListener('activate', (event) => {
  console.log('[SW] 激活中...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            console.log('[SW] 清理旧缓存:', name);
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 拦截请求：优先网络，离线回退缓存
self.addEventListener('fetch', (event) => {
  // 只处理 GET 请求
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // 网络请求成功，更新缓存
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // 网络失败，尝试读缓存
        console.log('[SW] 网络失败，回退缓存:', event.request.url);
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          // 如果连缓存都没有（比如 API 请求），返回一个兜底响应
          if (event.request.headers.get('accept')?.includes('text/html')) {
            return new Response('<h1>离线模式</h1><p>您访问的页面尚未缓存。</p>', {
              headers: { 'Content-Type': 'text/html; charset=utf-8' }
            });
          }
          return new Response('离线状态，资源不可用', { status: 503 });
        });
      })
  );
});
