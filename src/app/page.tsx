
import Link from "next/link";
import { loadPostsShift } from "@/lib/post-store";

export default async function HomePage() {
  const posts = await loadPostsShift();

  return (
    <main>
      <header>
        <h1>PTIT Found</h1>
        <p>Tìm đồ thất lạc trong trường PTIT</p>

        <nav>
          <Link href="/posts">Xem tất cả tin</Link>
          {" | "}
          <Link href="/login">Đăng nhập</Link>
        </nav>
      </header>

      <section>
        <h2>Bạn làm mất đồ hay nhặt được đồ?</h2>
        <p>
          Đăng tin để kết nối với cộng đồng sinh viên PTIT,
          giúp đồ thất lạc sớm trở về với chủ nhân.
        </p>

        <p>
          Hiện có <strong>{posts.length}</strong> tin đang được hiển thị.
        </p>

        <Link href="/posts">Khám phá tin đăng</Link>
      </section>
    </main>
  );
}
