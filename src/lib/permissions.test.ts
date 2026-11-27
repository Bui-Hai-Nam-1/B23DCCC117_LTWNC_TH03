
import { describe, expect, it } from "vitest";
import { hasRole, canManagePost } from "./permissions";

describe("hasRole", () => {
  it("allows an admin to access admin features", () => {
    expect(hasRole("ADMIN", "ADMIN")).toBe(true);
  });

  it("does not allow a normal user to access admin features", () => {
    expect(hasRole("USER", "ADMIN")).toBe(false);
  });

  it("allows an admin to access user features", () => {
    expect(hasRole("ADMIN", "USER")).toBe(true);
  });

  it("rejects an undefined role", () => {
    expect(hasRole(undefined, "USER")).toBe(false);
  });
});

describe("canManagePost", () => {
  it("allows the author to manage their own post", () => {
    expect(canManagePost("user-1", "user-1", "USER")).toBe(true);
  });

  it("allows an admin to manage any post", () => {
    expect(canManagePost("admin-1", "user-1", "ADMIN")).toBe(true);
  });

  it("rejects another user's post", () => {
    expect(canManagePost("user-2", "user-1", "USER")).toBe(false);
  });

  it("rejects missing user information", () => {
    expect(canManagePost(undefined, "user-1", "USER")).toBe(false);
  });
});
