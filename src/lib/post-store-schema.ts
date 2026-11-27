
import {
  CATEGORIES,
  PLACES,
} from "@/data/posts";
import type { Kind } from "@/types";
import type { CreatePostInput } from "@/lib/post-store";

export interface StoreValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateStorePost(
  input: CreatePostInput,
): StoreValidationResult {
  const errors: Record<string, string> = {};

  if (!input.title.trim()) {
    errors.title = "Vui lòng nhập tiêu đề";
  } else if (input.title.trim().length < 5) {
    errors.title = "Tiêu đề phải có ít nhất 5 ký tự";
  }

  if (!input.description.trim()) {
    errors.description = "Vui lòng nhập mô tả";
  }

  const validKinds: Kind[] = ["Thất lạc", "Nhặt được"];

  if (!validKinds.includes(input.kind)) {
    errors.kind = "Loại tin không hợp lệ";
  }

  if (!CATEGORIES.includes(input.category)) {
    errors.category = "Danh mục không hợp lệ";
  }

  if (!PLACES.includes(input.place)) {
    errors.place = "Địa điểm không hợp lệ";
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.date = "Ngày không hợp lệ";
  } else {
    const parsed = new Date(`${input.date}T00:00:00`);
    if (
      Number.isNaN(parsed.getTime()) ||
      parsed.toISOString().slice(0, 10) !== input.date
    ) {
      errors.date = "Ngày không hợp lệ";
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
