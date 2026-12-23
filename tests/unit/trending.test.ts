import { expect, it } from "vitest";
import { rankedArticles } from "@/lib/trending";
import { articleTagHref, articleTags, publishedTags, type Article } from "@/lib/articles";

const stories = ["one", "two", "three"].map((slug) => ({ slug }) as Article);
const row = (slug: string, value: string) => ({
  dimensionValues: [{ value: "/article/" + slug }],
  metricValues: [{ value }],
});
it("shows only published stories with measured views, ranked by total", () => {
  expect(rankedArticles(stories, [])).toEqual([]);
  expect(
    rankedArticles(stories, [
      row("one", "4"),
      row("two", "3"),
      row("two/", "2"),
      row("other", "99"),
      row("three", "0"),
      row("three", "NaN"),
    ]),
  ).toEqual([stories[1], stories[0]]);
});
it("prefers an editor-selected tag over inferred keywords", () => {
  const tag = { title: "Hardware", slug: "hardware" };
  const story = { ...stories[0], tags: [tag] };
  expect(articleTags(story)).toEqual([tag]);
  expect(publishedTags([story])).toContainEqual(tag);
  expect(articleTagHref(tag, story)).toBe("/tag/hardware");
});
