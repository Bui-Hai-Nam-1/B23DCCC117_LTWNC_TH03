"use server";

import { auth } from "@/auth";
import { createPost, updatePost, deletePost } from "@/lib/posts";
import { validatePost } from "@/lib/post-schema";
import type { CreatePostInput } from "@/types/post";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function requireUser() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return session.user;
}

export async function createPostAction(
  input: CreatePostInput,
) {
  const user = await requireUser();
  const validation = validatePost(input);

  if (!validation.valid) {
    return {
      success: false,
      errors: validation.errors,
    };
  }

  const post = await createPost(input, user.id);

  revalidatePath("/posts");
  revalidatePath("/my-posts");

  redirect(`/posts/${post.id}`);
}

export async function updatePostAction(
  id: string,
  input: Parameters<typeof updatePost>[1],
) {
  const user = await requireUser();
  const existingPost = await import("@/lib/posts").then(
    (module) => module.getPostById(id),
  );

  if (
    !existingPost ||
    (existingPost.authorId !== user.id && user.role !== "ADMIN")
  ) {
    return { success: false, error: "Không có quyền sửa bài đăng." };
  }

  const updatedPost = await updatePost(id, input);

  if (!updatedPost) {
    return { success: false, error: "Không tìm thấy bài đăng." };
  }

  revalidatePath("/posts");
  revalidatePath("/my-posts");
  revalidatePath(`/posts/${id}`);

  return { success: true };
}

export async function deletePostAction(id: string) {
  const user = await requireUser();
  const { getPostById } = await import("@/lib/posts");
  const existingPost = await getPostById(id);

  if (
    !existingPost ||
    (existingPost.authorId !== user.id && user.role !== "ADMIN")
  ) {
    return { success: false, error: "Không có quyền xóa bài đăng." };
  }

  const deleted = await deletePost(id);

  revalidatePath("/posts");
  revalidatePath("/my-posts");

  return { success: deleted };
}