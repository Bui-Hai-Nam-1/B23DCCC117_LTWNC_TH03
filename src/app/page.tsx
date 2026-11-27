import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <header>
        <h1>PTIT Found</h1>
        <p>Nền tảng tìm kiếm và trả lại đồ thất lạc tại PTIT.</p>
        <nav>
          <Link href="/posts">Xem bài đăng</Link>
          {" | "}
          <Link href="/login">Đăng nhập</Link>
        </nav>
      </header>

      <section>
        <h2>Bạn làm mất đồ hay nhặt được đồ?</h2>
        <p>
          Đăng tin để kết nối với người đang tìm kiếm hoặc chủ nhân của món đồ.
        </p>
        <Link href="/posts">Tìm đồ thất lạc</Link>
      </section>
    </main>
  );
}