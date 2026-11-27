
import { describe, expect, it } from "vitest";
import {
  loadPostsShift,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from "./posts";
import type { CreatePostInput } from "@/types/post";

const newPost: CreatePostInput = {
  title: "Lost student card",
  description: "Lost near the library",
  type: "LOST",
  category: "Documents",
  location: "PTIT Library",
  incidentDate: "2026-11-20",
  contactName: "Nguyen Van A",
  contactInfo: "test@example.com",
};

describe("posts data store", () => {

  it("loads posts", async () => {
    const posts = await loadPostsShift();

    expect(Array.isArray(posts)).toBe(true);
  });

  it("creates a post", async () => {
    const post = await createPost(newPost, "user-1");

    expect(post.title).toBe(newPost.title);
    expect(post.authorId).toBe("user-1");
    expect(post.status).toBe("OPEN");
  });

  it("gets a post by id", async () => {
    const created = await createPost(newPost, "user-1");
    const found = await getPostById(created.id);

    expect(found?.id).toBe(created.id);
  });

  it("updates a post", async () => {
    const created = await createPost(newPost, "user-1");

    const updated = await updatePost(created.id, {
      status: "RESOLVED",
    });

    expect(updated?.status).toBe("RESOLVED");
  });

  it("returns undefined for a missing post", async () => {
    const result = await updatePost("missing-id", {
      status: "RESOLVED",
    });

    expect(result).toBeUndefined();
  });

  it("deletes a post", async () => {
    const created = await createPost(newPost, "user-1");

    expect(await deletePost(created.id)).toBe(true);
    expect(await getPostById(created.id)).toBeUndefined();
  });

  it("returns false when deleting a missing post", async () => {
    expect(await deletePost("missing-id")).toBe(false);
  });
});
