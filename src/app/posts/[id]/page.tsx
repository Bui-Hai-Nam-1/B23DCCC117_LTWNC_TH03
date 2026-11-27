
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostById, loadPostsShift } from "@/lib/post-store";

export const revalidate = 30;

interface PostDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const posts = await loadPostsShift();

  return posts.slice(0, 10).map((post) => ({
    id: String(post.id),
  }));
}

export async function generateMetadata({
  params,
}: PostDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const postId = Number(id);

  if (!Number.isInteger(postId) || postId < 1) {
    return { title: "Không tìm thấy tin đăng" };
  }

  const post = await getPostById(postId);

  if (!post) {
    return { title: "Không tìm thấy tin đăng" };
  }

  const title = `${post.title} – ${post.place}`;
  const description = post.description;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
    },
  };
}

function formatDate(date: string): string {
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
}

export default async function PostDetailPage({
  params,
}: PostDetailPageProps) {
  const { id } = await params;
  const postId = Number(id);

  if (!Number.isInteger(postId) || postId < 1) {
    notFound();
  }

  const post = await getPostById(postId);

  if (!post) {
    notFound();
  }

  const updatedAt = new Date().toLocaleTimeString("vi-VN");

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Trang chủ",
        item: "/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tin đăng",
        item: "/posts",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c"),
        }}
      />

      <p>
        <Link href="/posts">← Quay lại danh sách tin</Link>
      </p>

      <h1>{post.title}</h1>
      <p>Loại tin: {post.kind}</p>
      <p>Danh mục: {post.category}</p>
      <p>Địa điểm: {post.place}</p>
      <p>Ngày đăng: {formatDate(post.date)}</p>
      <p>Người đăng: {post.authorEmail}</p>
      <p>Mô tả: {post.description}</p>
      <p>Cập nhật lúc: {updatedAt}</p>
    </main>
  );
}
