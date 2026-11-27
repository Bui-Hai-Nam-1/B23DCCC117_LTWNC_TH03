
"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";
import { createPost, updatePost } from "@/lib/post-store";
import { validateStorePost } from "@/lib/post-store-schema";
import type { CreatePostInput } from "@/lib/post-store";
import type { Kind } from "@/types";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function requireUser() {
  const session = await auth();

  if (!session?.user) redirect("/login");

  return session.user;
}

export async function createPostAction(formData: FormData) {
  const user = await requireUser();

  const input: CreatePostInput = {
    title: String(formData.get("title") ?? ""),
    kind: String(formData.get("kind") ?? "") as Kind,
    category: String(formData.get("category") ?? "") as CreatePostInput["category"],
    place: String(formData.get("place") ?? "") as CreatePostInput["place"],
    date: String(formData.get("date") ?? ""),
    description: String(formData.get("description") ?? ""),
  };

  const validation = validateStorePost(input);

  if (!validation.valid) {
  throw new Error(Object.values(validation.errors).join("; "));
}

  await createPost(input, user.email ?? user.id);

  revalidatePath("/my-posts");
  revalidatePath("/admin");
  redirect("/my-posts");
}

export async function resolvePostAction(formData: FormData) {
  const user = await requireUser();
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id < 1) return;

  const post = db.posts.find((item) => item.id === id);

  if (!post || post.authorEmail !== user.email) return;

  await updatePost(id, { resolved: true });

  revalidatePath("/my-posts");
  revalidatePath("/posts");
  revalidatePath(`/posts/${id}`);
}
