import { fetchUsers } from "@/lib/data";
import Link from "next/link";

// 这是一个 SSR 页面
// 数据在服务端获取，用户看到的首屏就是完整渲染好的 HTML
export default async function SSRPage() {
  const startTime = Date.now();

  // 在服务端获取数据（用户无感知，不会看到 loading）
  const users = await fetchUsers(1500);

  const renderTime = Date.now() - startTime;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
              SSR
            </span>
            <h1 className="text-3xl font-bold text-gray-900">
              服务端渲染 (Server-Side Rendering)
            </h1>
          </div>
          <p className="text-gray-600">
            数据在服务端获取，首屏直接展示完整内容，无需等待客户端加载
          </p>
        </div>

        {/* 渲染信息 */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
          <h2 className="text-sm font-semibold text-blue-900 mb-2">
            渲染信息
          </h2>
          <div className="space-y-1 text-sm text-blue-800">
            <p>数据获取时间: {renderTime}ms</p>
            <p>渲染方式: 服务端渲染 (SSR)</p>
            <p>特点: 首屏即有内容，SEO 友好</p>
          </div>
        </div>

        {/* 用户列表 */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">用户列表</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {users.map((user) => (
              <div
                key={user.id}
                className="px-6 py-4 flex items-center hover:bg-gray-50 transition-colors"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 rounded-full bg-gray-200"
                />
                <div className="ml-4 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-900">
                      {user.name}
                    </h3>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.role === "管理员"
                          ? "bg-purple-100 text-purple-800"
                          : user.role === "编辑"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {user.role}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{user.email}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    注册时间: {user.createdAt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 导航 */}
        <div className="mt-8 flex gap-4">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← 返回首页
          </Link>
          <Link
            href="/csr"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            查看 CSR 对比 →
          </Link>
        </div>
      </div>
    </div>
  );
}
