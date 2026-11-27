
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { approvePost, hidePost } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user) redirect("/login");
  if (session.user.role !== "admin") redirect("/");

  const pendingPosts = db.posts.filter(
    (post) => post.status === "pending",
  );

  return (
    <main>
      <h1>Quản trị PTIT Found</h1>
      <p>Xin chào, {session.user.name}!</p>
      <p>Email: {session.user.email}</p>

      <h2>Tin đăng chờ duyệt ({pendingPosts.length})</h2>

      {pendingPosts.length === 0 ? (
        <p>Không có tin nào đang chờ duyệt.</p>
      ) : (
        <ul>
          {pendingPosts.map((post) => (
            <li key={post.id}>
              <h3>{post.title}</h3>
              <p>Loại tin: {post.kind}</p>
              <p>Danh mục: {post.category}</p>
              <p>Địa điểm: {post.place}</p>
              <p>Ngày đăng: {post.date}</p>
              <p>Người đăng: {post.authorEmail}</p>
              <p>{post.description}</p>

              <form action={approvePost}>
                <input type="hidden" name="id" value={post.id} />
                <button type="submit">Duyệt tin</button>
              </form>

              <form action={hidePost}>
                <input type="hidden" name="id" value={post.id} />
                <button type="submit">Ẩn tin</button>
              </form>
            </li>
          ))}
        </ul>
      )}

      <Link href="/">Về trang chủ</Link>
    </main>
  );
}
