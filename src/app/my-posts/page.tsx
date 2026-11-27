import Link from "next/link";
import { auth } from "@/auth";
import { loadPostsShift } from "@/lib/posts";
import PostForm from "@/components/PostForm";
export const dynamic = "force-dynamic";

export default async function MyPostsPage() {
  const session = await auth();

  if (!session?.user) {
    return null;
  }

  const posts = await loadPostsShift();
  const myPosts = posts.filter(
    (post) => post.authorId === session.user.id,
  );

  return (
    <main>
      <h1>Bài đăng của tôi</h1>

      <p>Xin chào, {session.user.name}!</p>
      <PostForm />

      {myPosts.length === 0 ? (
        <p>Bạn chưa có bài đăng nào.</p>
      ) : (
        <ul>
          {myPosts.map((post) => (
            <li key={post.id}>
              <h2>
                <Link href={`/posts/${post.id}`}>
                  {post.title}
                </Link>
              </h2>
              <p>{post.description}</p>
              <p>Địa điểm: {post.location}</p>
              <p>Trạng thái: {post.status}</p>
            </li>
          ))}
        </ul>
      )}

      <Link href="/posts">Xem tất cả bài đăng</Link>
    </main>
  );
}