"use client";

import { useState } from "react";
import { createPostAction } from "@/app/my-posts/actions";
import type { CreatePostInput, PostType } from "@/types/post";

export default function PostForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);

    const input: CreatePostInput = {
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      type: String(formData.get("type") ?? "LOST") as PostType,
      category: String(formData.get("category") ?? ""),
      location: String(formData.get("location") ?? ""),
      incidentDate: String(formData.get("incidentDate") ?? ""),
      imageUrl: String(formData.get("imageUrl") ?? ""),
      contactName: String(formData.get("contactName") ?? ""),
      contactInfo: String(formData.get("contactInfo") ?? ""),
    };

    try {
      const result = await createPostAction(input);

      if (result && !result.success) {
        setError(
          Object.values(result.errors ?? {}).join(", ") ||
            "Không thể tạo bài đăng.",
        );
      }
    } catch {
      setError("Đã xảy ra lỗi khi tạo bài đăng.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Tạo bài đăng mới</h2>

      <label htmlFor="title">Tiêu đề</label>
      <input id="title" name="title" required minLength={5} />

      <label htmlFor="description">Mô tả</label>
      <textarea id="description" name="description" required />

      <label htmlFor="type">Loại bài đăng</label>
      <select id="type" name="type" defaultValue="LOST">
        <option value="LOST">Đồ thất lạc</option>
        <option value="FOUND">Đồ nhặt được</option>
      </select>

      <label htmlFor="category">Danh mục</label>
      <input id="category" name="category" required />

      <label htmlFor="location">Địa điểm</label>
      <input id="location" name="location" required />

      <label htmlFor="incidentDate">Ngày xảy ra</label>
      <input
        id="incidentDate"
        name="incidentDate"
        type="date"
        required
      />

      <label htmlFor="imageUrl">URL hình ảnh (không bắt buộc)</label>
      <input id="imageUrl" name="imageUrl" type="url" />

      <label htmlFor="contactName">Tên người liên hệ</label>
      <input id="contactName" name="contactName" required />

      <label htmlFor="contactInfo">Thông tin liên hệ</label>
      <input id="contactInfo" name="contactInfo" required />

      <button type="submit" disabled={loading}>
        {loading ? "Đang đăng..." : "Đăng bài"}
      </button>

      {error && <p role="alert">{error}</p>}
    </form>
  );
}