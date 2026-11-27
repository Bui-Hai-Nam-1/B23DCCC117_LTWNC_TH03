
"use server";

import { auth } from "@/auth";
import { updatePost } from "@/lib/post-store";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function checkAdmin() {
  const session = await auth();

  if (!session?.user) redirect("/login");
  if (session.user.role !== "admin") redirect("/");
}

export async function approvePost(formData: FormData) {
  await checkAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) return;

  await updatePost(id, { status: "approved" });
  revalidatePath("/admin");
  revalidatePath("/posts");
  revalidatePath("/");
}

export async function hidePost(formData: FormData) {
  await checkAdmin();

  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) return;

  await updatePost(id, { status: "hidden" });
  revalidatePath("/admin");
}
