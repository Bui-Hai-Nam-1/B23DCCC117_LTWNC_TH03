
import { describe, expect, it } from "vitest";
import {
  formatDate,
  getPostTypeLabel,
  getPostStatusLabel,
} from "./format";

describe("formatDate", () => {
  it("formats a valid date in Vietnamese", () => {
    expect(formatDate("2026-11-27")).toBe("27/11/2026");
  });

  it("returns an error label for an invalid date", () => {
    expect(formatDate("invalid-date")).toBe("Invalid date");
  });
});

describe("getPostTypeLabel", () => {
  it("returns the lost label", () => {
    expect(getPostTypeLabel("LOST")).toBe("Đồ thất lạc");
  });

  it("returns the found label", () => {
    expect(getPostTypeLabel("FOUND")).toBe("Đồ nhặt được");
  });
});

describe("getPostStatusLabel", () => {
  it("returns the open label", () => {
    expect(getPostStatusLabel("OPEN")).toBe("Đang tìm kiếm");
  });

  it("returns the resolved label", () => {
    expect(getPostStatusLabel("RESOLVED")).toBe("Đã giải quyết");
  });
});
