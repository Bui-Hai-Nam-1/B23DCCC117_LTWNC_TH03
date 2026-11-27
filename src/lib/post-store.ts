
import { db } from "@/lib/db";
import type { Post, Kind } from "@/types";

export interface PostFilters {
  q?: string;
  kind?: Kind | "";
  sort?: "newest" | "oldest" | "";
}

export interface CreatePostInput {
  title: string;
  kind: Kind;
  category: Post["category"];
  place: Post["place"];
  date: string;
  description: string;
}

export async function loadPostsShift(
  filters: PostFilters = {},
): Promise<Post[]> {
  await new Promise((resolve) => setTimeout(resolve, 600));

  const keyword = filters.q?.trim().toLocaleLowerCase("vi") ?? "";

  let posts = db.posts.filter(
    (post) => post.status === "approved" && !post.resolved,
  );

  if (keyword) {
    posts = posts.filter((post) =>
      post.title.toLocaleLowerCase("vi").includes(keyword),
    );
  }

  if (filters.kind) {
    posts = posts.filter((post) => post.kind === filters.kind);
  }

  const result = [...posts];

  if (filters.sort === "newest") {
    result.sort((a, b) => b.date.localeCompare(a.date));
  } else if (filters.sort === "oldest") {
    result.sort((a, b) => a.date.localeCompare(b.date));
  }

  return result;
}

export async function getPostById(
  id: number,
): Promise<Post | undefined> {
  return db.posts.find(
    (post) =>
      post.id === id &&
      post.status === "approved" &&
      !post.resolved,
  );
}

export async function createPost(
  input: CreatePostInput,
  authorEmail: string,
): Promise<Post> {
  const post: Post = {
    id: db.nextPostId++,
    ...input,
    authorEmail,
    status: "pending",
    resolved: false,
  };

  db.posts.unshift(post);
  return post;
}

export async function updatePost(
  id: number,
  input: Partial<Pick<Post, "resolved" | "status">>,
): Promise<Post | undefined> {
  const post = db.posts.find((item) => item.id === id);

  if (!post) return undefined;

  Object.assign(post, input);
  return post;
}

export async function deletePost(id: number): Promise<boolean> {
  const index = db.posts.findIndex((post) => post.id === id);

  if (index === -1) return false;

  db.posts.splice(index, 1);
  return true;
}
