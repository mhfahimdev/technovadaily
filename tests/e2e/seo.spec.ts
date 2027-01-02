import { expect, test } from "@playwright/test";

test.skip(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== "fixture1", "Requires local GROQ fixtures");

test("article and review social images are crawlable PNGs with page-specific metadata", async ({ page, request }) => {
  for (const path of ["/article/guide", "/review/fixture-review"]) {
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(path + "$"));
    const image = await page.locator('meta[property="og:image"]').first().getAttribute("content");
    expect(image).toContain("/api/social" + path);
    const response = await request.get(image!);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/png");
  }
  expect((await request.get("/api/social/article/draft")).status()).toBe(404);
});

test("archive canonicals normalize page one and retain valid directory pages", async ({ page }) => {
  await page.goto("/category/guides?page=1");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/category\/guides$/);
  await page.goto("/tag/robotics?sort=oldest");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await page.goto("/ai-tools?page=2");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/ai-tools\?page=2$/);
  await page.goto("/article/guide");
  await expect(page.getByRole("link", { name: "More Guides articles" })).toBeVisible();
});
