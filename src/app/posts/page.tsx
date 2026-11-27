
import Link from "next/link";
import { loadPostsShift } from "@/lib/post-store";
import type { Kind } from "@/types";

interface PostsPageProps {
  searchParams: Promise<{
    q?: string;
    kind?: string;
    sort?: string;
  }>;
}

function formatDate(date: string): string {
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
}

export default async function PostsPage({
  searchParams,
}: PostsPageProps) {
  const params = await searchParams;
  const q = params.q ?? "";

  const kind: Kind | "" =
    params.kind === "Thất lạc" || params.kind === "Nhặt được"
      ? params.kind
      : "";

  const sort =
    params.sort === "newest" || params.sort === "oldest"
      ? params.sort
      : "";

  const posts = await loadPostsShift({ q, kind, sort });
  const renderedAt = new Date().toLocaleTimeString("vi-VN");

  return (
    <main>
      <h1>Danh sách tin đăng</h1>

      <form action="/posts" method="get">
        <div>
          <label htmlFor="q">Tìm kiếm</label>
          <input
            id="q"
            name="q"
            defaultValue={q}
            placeholder="Nhập tên đồ vật"
          />
        </div>

        <div>
          <label htmlFor="kind">Loại tin</label>
          <select id="kind" name="kind" defaultValue={kind}>
            <option value="">Tất cả</option>
            <option value="Thất lạc">Thất lạc</option>
            <option value="Nhặt được">Nhặt được</option>
          </select>
        </div>

        <div>
          <label htmlFor="sort">Sắp xếp</label>
          <select id="sort" name="sort" defaultValue={sort}>
            <option value="">Mặc định</option>
            <option value="newest">Mới nhất</option>
            <option value="oldest">Cũ nhất</option>
          </select>
        </div>

        <button type="submit">Lọc</button>
      </form>

      <p>Có {posts.length} tin đang hiển thị</p>
      <p>Render lúc: {renderedAt}</p>

      {posts.length === 0 ? (
        <p>Không có tin nào phù hợp</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Tiêu đề</th>
              <th>Loại tin</th>
              <th>Địa điểm</th>
              <th>Ngày đăng</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>
                  <Link href={`/posts/${post.id}`}>
                    {post.title}
                  </Link>
                </td>
                <td>{post.kind}</td>
                <td>{post.place}</td>
                <td>{formatDate(post.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p>
        <Link href="/">Về trang chủ</Link>
      </p>
    </main>
  );
}
