import { expect, it } from "vitest";
import { schemaTypes } from "@/sanity/schemaTypes";

it("registers the six TechNovaDaily document types", () => {
  const names = schemaTypes.filter(({ type }) => type === "document").map(({ name }) => name);
  expect(names.sort()).toEqual(["aiTool", "article", "author", "category", "review", "tag"]);
});
