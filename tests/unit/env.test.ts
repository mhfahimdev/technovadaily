import { describe, expect, it } from "vitest";
import { getSanityConfig, getSiteUrl } from "@/lib/env";

describe("environment variables", () => {
  it("normalises a valid site URL and falls back safely", () => {
    expect(getSiteUrl("https://example.com/path")).toBe("https://example.com");
    expect(getSiteUrl("javascript:alert(1)")).toBe("https://technovadaily.example.com");
    expect(getSiteUrl("")).toBe("https://technovadaily.example.com");
  });

  it("accepts valid Sanity config and rejects unsafe values", () => {
    expect(getSanityConfig("abc123", "production")).toEqual({ projectId: "abc123", dataset: "production" });
    expect(() => getSanityConfig("abc/../evil", "production")).toThrow();
    expect(() => getSanityConfig("abc123", "production?query=x")).toThrow();
    expect(() => getSanityConfig("", "")).toThrow();
  });
});
