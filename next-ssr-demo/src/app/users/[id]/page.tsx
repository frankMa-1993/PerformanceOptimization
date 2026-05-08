import { fetchUserById, fetchUsers } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

// 动态路由参数类型
interface Props {
  params: {
    id: string;
  };
}

// 生成静态参数（SSG 预渲染）
export async function generateStaticParams() {
  const users = await fetchUsers(0); // 无延迟获取
  return users.map((user) => ({
    id: user.id.toString(),
  }));
}

// 动态元数据
export async function generateMetadata({ params }: Props) {
  const user = await fetchUserById(parseInt(params.id), 0);
  return {
    title: user ? `${user.name} - 用户详情` : "用户未找到",
    description: user
      ? `查看 ${user.name} 的详细资料`
      : "该用户不存在",
  };
}

// 用户详情页 - SSR
export default async function UserDetailPage({ params }: Props) {
  const user = await fetchUserById(parseInt(params.id));

  if (!user) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
              SSR + 动态路由
            </span>
            <h1 className="text-3xl font-bold text-gray-900">用户详情</h1>
          </div>
          <p className="text-gray-600">
            动态路由 + 服务端数据获取 + 动态元数据
          </p>
        </div>

        {/* 用户信息卡片 */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-8 text-center border-b border-gray-200">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-full bg-gray-200 mx-auto mb-4"
            />
            <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-2 ${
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

          <div className="px-6 py-6 space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-500">用户 ID</span>
              <span className="text-gray-900 font-medium">{user.id}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-500">邮箱</span>
              <span className="text-gray-900 font-medium">{user.email}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-500">角色</span>
              <span className="text-gray-900 font-medium">{user.role}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-500">注册时间</span>
              <span className="text-gray-900 font-medium">
                {user.createdAt}
              </span>
            </div>
          </div>
        </div>

        {/* 导航 */}
        <div className="mt-8 flex gap-4">
          <Link
            href="/ssr"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← 返回用户列表
          </Link>
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            返回首页
          </Link>
        </div>
      </div>
    </div>
  );
}
