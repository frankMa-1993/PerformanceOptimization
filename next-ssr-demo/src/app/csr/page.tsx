"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { fetchUsers, User } from "@/lib/data";

// 这是一个 CSR 页面
// 数据在客户端获取，用户会先看到 loading，然后才看到内容
export default function CSRPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [fetchTime, setFetchTime] = useState(0);

  useEffect(() => {
    const startTime = Date.now();

    // 在客户端获取数据（用户会看到 loading 状态）
    fetchUsers(1500)
      .then((data) => {
        setUsers(data);
        setFetchTime(Date.now() - startTime);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded">
              CSR
            </span>
            <h1 className="text-3xl font-bold text-gray-900">
              客户端渲染 (Client-Side Rendering)
            </h1>
          </div>
          <p className="text-gray-600">
            数据在客户端获取，首屏先展示 loading，数据加载完成后更新内容
          </p>
        </div>

        {/* 渲染信息 */}
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-8">
          <h2 className="text-sm font-semibold text-orange-900 mb-2">
            渲染信息
          </h2>
          <div className="space-y-1 text-sm text-orange-800">
            <p>数据获取时间: {loading ? "加载中..." : `${fetchTime}ms`}</p>
            <p>渲染方式: 客户端渲染 (CSR)</p>
            <p>特点: 首屏为 loading 状态，数据加载后更新</p>
          </div>
        </div>

        {/* 用户列表 */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">用户列表</h2>
          </div>

          {/* Loading 状态 */}
          {loading && (
            <div className="px-6 py-12 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-500">正在加载数据...</p>
              <p className="mt-2 text-sm text-gray-400">
                模拟 1.5 秒网络延迟
              </p>
            </div>
          )}

          {/* 错误状态 */}
          {error && (
            <div className="px-6 py-12 text-center">
              <p className="text-red-500">加载失败: {error}</p>
            </div>
          )}

          {/* 数据展示 */}
          {!loading && !error && (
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
          )}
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
            href="/ssr"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            查看 SSR 对比 →
          </Link>
        </div>
      </div>
    </div>
  );
}
