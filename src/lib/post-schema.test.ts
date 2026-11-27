
import { describe, expect, it } from "vitest";
import { validatePost } from "./post-schema";
import type { CreatePostInput } from "@/types/post";

const validPost: CreatePostInput = {
  title: "Lost student card",
  description: "A student card was found near the library.",
  type: "LOST",
  category: "Personal belongings",
  location: "PTIT Library",
  incidentDate: "2026-11-20",
  contactName: "Nguyen Van A",
  contactInfo: "example@email.com",
};

describe("validatePost", () => {
  it("accepts valid post data", () => {
    const result = validatePost(validPost);

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("rejects an empty title", () => {
    const result = validatePost({
      ...validPost,
      title: "",
    });

    expect(result.valid).toBe(false);
    expect(result.errors.title).toBeDefined();
  });

  it("rejects a title shorter than 5 characters", () => {
    const result = validatePost({
      ...validPost,
      title: "Pen",
    });

    expect(result.valid).toBe(false);
    expect(result.errors.title).toBeDefined();
  });

  it("rejects an invalid date", () => {
    const result = validatePost({
      ...validPost,
      incidentDate: "not-a-date",
    });

    expect(result.valid).toBe(false);
    expect(result.errors.incidentDate).toBeDefined();
  });

  it("rejects an invalid image URL", () => {
    const result = validatePost({
      ...validPost,
      imageUrl: "javascript:alert(1)",
    });

    expect(result.valid).toBe(false);
    expect(result.errors.imageUrl).toBeDefined();
  });
});
