import { expect, test } from "@playwright/test";

test.skip(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== "fixture1", "Requires local GROQ fixtures");

test("editorial fields, structured data and heading anchors survive rendering", async ({ page }) => {
  await page.goto("/article/guide");
  await expect(page).toHaveTitle("Research guide | TechNovaDaily");
  await expect(page.getByText(/4 min read/)).toBeVisible();
  await expect(page.locator("article h2 strong")).toHaveCount(2);
  await expect(page.locator("#findings-2")).toBeVisible();
  const json = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(json.map(value => JSON.parse(value)).flat()).toContainEqual(
    expect.objectContaining({ headline: "AI guide", description: "Research </script> notes" })
  );
});

test("CMS routes and sitemap only expose published content", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/author/ada", "/category/labs", "/tag/robotics"]) {
    expect(sitemap).toContain(path);
    await page.goto(path);
    await expect(page.locator('a[href="/article/lab"]').first()).toBeVisible();
  }
  for (const slug of ["draft", "future"]) {
    expect(sitemap).not.toContain(`/article/${slug}`);
    await page.goto(`/article/${slug}`);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  }
});

test("mobile search handles repeated parameters and invalid pages", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/search?q=AI&q=other&page=bad");
  await expect(page.getByRole("searchbox", { name: "Search articles" })).toHaveValue("AI");
  await expect(page.locator('a[href="/article/guide"]').first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("review-only author resolves and appears in sitemap", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/author/rae");
  expect(sitemap).toContain("/review/fixture-review");
  expect(new Set(sitemap.match(/<loc>[^<]+<\/loc>/g)).size).toBe((sitemap.match(/<loc>/g) ?? []).length);
  await page.goto("/author/rae");
  await expect(page.getByRole("heading", { name: "Rae Reviewer" })).toBeVisible();
  await expect(page.locator('a[href="/review/fixture-review"]').first()).toBeVisible();
  await page.goto("/author/unknown-author");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});
