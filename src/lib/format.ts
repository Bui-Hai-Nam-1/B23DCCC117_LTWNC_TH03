
import type { PostStatus, PostType } from "@/types/post";

export function formatDate(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Invalid date";
  }

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(parsedDate);
}

export function getPostTypeLabel(type: PostType): string {
  return type === "LOST" ? "Đồ thất lạc" : "Đồ nhặt được";
}

export function getPostStatusLabel(status: PostStatus): string {
  return status === "OPEN" ? "Đang tìm kiếm" : "Đã giải quyết";
}
