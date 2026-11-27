import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <main>
      <h1>Trang quản trị PTIT Found</h1>

      <p>Xin chào, {session.user.name}!</p>
      <p>Email: {session.user.email}</p>
      <p>Vai trò: {session.user.role}</p>

      <h2>Chức năng quản trị</h2>
      <ul>
        <li>Quản lý bài đăng thất lạc</li>
        <li>Quản lý bài đăng nhặt được</li>
        <li>Kiểm duyệt nội dung</li>
      </ul>

      <Link href="/">Về trang chủ</Link>
    </main>
  );
}