import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import covers from "@/content/covers.json";
import tools from "@/content/tools.json";
import { articleCover } from "@/lib/covers";
import { filterTools } from "@/lib/articles";
import { safeLink } from "@/lib/media";

it("maps each article illustration to an asset and alt text", () => {
  for (const [slug, alt] of Object.entries(covers)) {
    expect(alt.trim()).toBeTruthy();
    expect(existsSync("public" + articleCover(slug)?.src)).toBe(true);
  }
  expect(articleCover("unknown-article")).toBeUndefined();
});

it("lists distinct tools with valid website URLs and searchable tasks", () => {
  expect(new Set(tools.map(tool => tool.slug)).size).toBe(tools.length);
  for (const tool of tools) expect(safeLink(tool.website)).toBe(tool.website);
  expect(filterTools(tools, "subtitle", "free").map(tool => tool.slug)).toContain("whisper");
});
