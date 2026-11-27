
import Link from "next/link";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { createPostAction, resolvePostAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function MyPostsPage() {
  const session = await auth();

  if (!session?.user) redirect("/login");

  const myPosts = db.posts
    .filter((post) => post.authorEmail === session.user.email)
    .sort((a, b) => b.id - a.id);

  return (
    <main>
      <h1>Bài đăng của tôi</h1>
      <p>Xin chào, {session.user.name}!</p>

      <section>
        <h2>Đăng tin mới</h2>

        <form action={createPostAction}>
          <p>
            <label htmlFor="title">Tiêu đề</label>
            <input id="title" name="title" required minLength={5} />
          </p>

          <p>
            <label htmlFor="kind">Loại tin</label>
            <select id="kind" name="kind" required>
              <option value="Thất lạc">Thất lạc</option>
              <option value="Nhặt được">Nhặt được</option>
            </select>
          </p>

          <p>
            <label htmlFor="category">Danh mục</label>
            <select id="category" name="category" required>
              <option value="Thẻ sinh viên">Thẻ sinh viên</option>
              <option value="Ví – giấy tờ">Ví – giấy tờ</option>
              <option value="Điện thoại">Điện thoại</option>
              <option value="Chìa khóa">Chìa khóa</option>
              <option value="Khác">Khác</option>
            </select>
          </p>

          <p>
            <label htmlFor="place">Địa điểm</label>
            <select id="place" name="place" required>
              <option value="Tòa A2">Tòa A2</option>
              <option value="Tòa B1">Tòa B1</option>
              <option value="Tòa C3">Tòa C3</option>
              <option value="Thư viện">Thư viện</option>
            </select>
          </p>

          <p>
            <label htmlFor="date">Ngày xảy ra</label>
            <input id="date" name="date" type="date" required />
          </p>

          <p>
            <label htmlFor="description">Mô tả</label>
            <textarea
              id="description"
              name="description"
              required
              rows={4}
            />
          </p>

          <button type="submit">Gửi tin chờ duyệt</button>
        </form>
      </section>

      <section>
        <h2>Tin của tôi ({myPosts.length})</h2>

        {myPosts.length === 0 ? (
          <p>Bạn chưa có bài đăng nào.</p>
        ) : (
          <ul>
            {myPosts.map((post) => (
              <li key={post.id}>
                <h3>{post.title}</h3>
                <p>Loại tin: {post.kind}</p>
                <p>Địa điểm: {post.place}</p>
                <p>Ngày đăng: {post.date}</p>
                <p>Trạng thái: {post.status}</p>
                <p>
                  Tình trạng: {post.resolved ? "Đã giải quyết" : "Chưa giải quyết"}
                </p>

                {post.status === "approved" && !post.resolved && (
                  <form action={resolvePostAction}>
                    <input type="hidden" name="id" value={post.id} />
                    <button type="submit">Đánh dấu đã giải quyết</button>
                  </form>
                )}

                {post.status === "approved" && !post.resolved && (
                  <Link href={`/posts/${post.id}`}>Xem tin công khai</Link>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <p>
        <Link href="/posts">Xem tất cả tin</Link>
      </p>
    </main>
  );
}
