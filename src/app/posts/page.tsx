import Link from "next/link";
import { loadPostsShift } from "@/lib/posts";

interface PostsPageProps {
  searchParams: Promise<{
    q?: string;
  }>;
}

export default async function PostsPage({
  searchParams,
}: PostsPageProps) {
  const { q = "" } = await searchParams;
  const posts = await loadPostsShift();

  const keyword = q.trim().toLocaleLowerCase("vi");
  const filteredPosts = posts.filter((post) =>
    `${post.title} ${post.description} ${post.location}`
      .toLocaleLowerCase("vi")
      .includes(keyword),
  );

  return (
    <main>
      <h1>Danh sách bài đăng</h1>

      <form action="/posts" method="get">
        <label htmlFor="q">Tìm kiếm</label>
        <input
          id="q"
          name="q"
          defaultValue={q}
          placeholder="Nhập tên đồ vật hoặc địa điểm"
        />
        <button type="submit">Tìm</button>
      </form>

      <p>Tìm thấy {filteredPosts.length} bài đăng.</p>

      {filteredPosts.length === 0 ? (
        <p>Không tìm thấy bài đăng phù hợp.</p>
      ) : (
        <ul>
          {filteredPosts.map((post) => (
            <li key={post.id}>
              <h2>
                <Link href={`/posts/${post.id}`}>{post.title}</Link>
              </h2>
              <p>{post.description}</p>
              <p>Địa điểm: {post.location}</p>
            </li>
          ))}
        </ul>
      )}

      <p>
        <Link href="/">Về trang chủ</Link>
      </p>
    </main>
  );
}