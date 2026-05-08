import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 标题区域 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Next.js SSR 演示
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            这个 Demo 展示了 Next.js 中服务端渲染（SSR）与客户端渲染（CSR）的区别，
            以及动态路由、数据获取等核心特性。
          </p>
        </div>

        {/* 功能卡片 */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* SSR 卡片 */}
          <Link href="/ssr" className="group">
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-2 border-transparent hover:border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                  SSR
                </span>
                <h2 className="text-xl font-semibold text-gray-900 group-hover:text-green-700">
                  服务端渲染
                </h2>
              </div>
              <p className="text-gray-600 mb-4">
                数据在服务端获取，首屏直接展示完整内容。用户无需等待数据加载，
                对 SEO 友好，适合内容型页面。
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  首屏即有内容
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  SEO 友好
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  服务端获取数据
                </li>
              </ul>
            </div>
          </Link>

          {/* CSR 卡片 */}
          <Link href="/csr" className="group">
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-2 border-transparent hover:border-orange-200">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-orange-100 text-orange-800 text-sm font-medium px-3 py-1 rounded-full">
                  CSR
                </span>
                <h2 className="text-xl font-semibold text-gray-900 group-hover:text-orange-700">
                  客户端渲染
                </h2>
              </div>
              <p className="text-gray-600 mb-4">
                数据在客户端获取，首屏先展示 loading 状态。适合交互复杂的页面，
                可以配合状态管理使用。
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                  首屏为 loading
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                  客户端获取数据
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                  适合交互型应用
                </li>
              </ul>
            </div>
          </Link>
        </div>

        {/* 技术特性 */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            本 Demo 包含的技术特性
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">
                App Router
              </h3>
              <p className="text-sm text-gray-600">
                使用 Next.js 14 App Router，支持服务端组件、流式传输等现代特性
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">
                动态路由
              </h3>
              <p className="text-sm text-gray-600">
                用户详情页使用动态路由 [id]，支持 SSG 预渲染和 SSR
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">
                动态元数据
              </h3>
              <p className="text-sm text-gray-600">
                根据页面内容动态生成 title 和 description，提升 SEO 效果
              </p>
            </div>
          </div>
        </div>

        {/* 用户列表示例 */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 mb-4">点击上方卡片查看不同渲染方式的对比</p>
          <div className="flex justify-center gap-4">
            <Link
              href="/ssr"
              className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              体验 SSR →
            </Link>
            <Link
              href="/csr"
              className="inline-flex items-center px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
            >
              体验 CSR →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
