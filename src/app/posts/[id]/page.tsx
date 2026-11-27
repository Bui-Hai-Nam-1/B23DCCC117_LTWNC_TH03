import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostById, loadPostsShift } from "@/lib/posts";
import {
  formatDate,
  getPostStatusLabel,
  getPostTypeLabel,
} from "@/lib/format";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await loadPostsShift();

  return posts.map((post) => ({
    id: post.id,
  }));
}

interface PostDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostDetailPage({
  params,
}: PostDetailPageProps) {
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  return (
    <main>
      <h1>{post.title}</h1>

      <p>Loại bài đăng: {getPostTypeLabel(post.type)}</p>
      <p>Danh mục: {post.category}</p>
      <p>Mô tả: {post.description}</p>
      <p>Địa điểm: {post.location}</p>
      <p>Ngày xảy ra: {formatDate(post.incidentDate)}</p>
      <p>Người liên hệ: {post.contactName}</p>
      <p>Thông tin liên hệ: {post.contactInfo}</p>
      <p>Trạng thái: {getPostStatusLabel(post.status)}</p>

      <Link href="/posts">Quay lại danh sách</Link>
    </main>
  );
}