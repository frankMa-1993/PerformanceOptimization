// 模拟用户数据 - 实际项目中可能来自数据库或外部 API
export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar: string;
  createdAt: string;
}

export const users: User[] = [
  {
    id: 1,
    name: "张三",
    email: "zhangsan@example.com",
    role: "管理员",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan",
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    name: "李四",
    email: "lisi@example.com",
    role: "编辑",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lisi",
    createdAt: "2024-02-20",
  },
  {
    id: 3,
    name: "王五",
    email: "wangwu@example.com",
    role: "用户",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu",
    createdAt: "2024-03-10",
  },
  {
    id: 4,
    name: "赵六",
    email: "zhaoliu@example.com",
    role: "用户",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu",
    createdAt: "2024-04-05",
  },
  {
    id: 5,
    name: "孙七",
    email: "sunqi@example.com",
    role: "编辑",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sunqi",
    createdAt: "2024-05-12",
  },
];

// 模拟异步获取数据（带延迟）
export async function fetchUsers(delay = 1500): Promise<User[]> {
  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, delay));
  return users;
}

// 模拟获取单个用户
export async function fetchUserById(
  id: number,
  delay = 800
): Promise<User | undefined> {
  await new Promise((resolve) => setTimeout(resolve, delay));
  return users.find((user) => user.id === id);
}
