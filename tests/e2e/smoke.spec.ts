import { expect, test } from "@playwright/test";

test("homepage shows the brand, lead story and categories", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Explore Technology. Discover Tomorrow." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Latest articles" })).toBeVisible();
  await expect(page.getByRole("link", { name: "AI News" }).first()).toBeVisible();
});

test("category page lists articles", async ({ page }) => {
  await page.goto("/category/guides");
  await expect(page.getByRole("heading", { name: "Guides", exact: true })).toBeVisible();
  await expect(page.locator('a[href^="/article/"]').first()).toBeVisible();
});

test("article page opens from a category", async ({ page }) => {
  await page.goto("/category/guides");
  await page.locator('a[href^="/article/"]').first().click();
  await expect(page).toHaveURL(/\/article\//);
  await expect(page.locator("article h1")).toBeVisible();
  await expect(page.getByText(/min read/)).toBeVisible();
});

test("search finds articles and handles no results", async ({ page }) => {
  await page.goto("/search?q=AI");
  await expect(page.getByText(/results? for/)).toBeVisible();
  await expect(page.locator('a[href^="/article/"]').first()).toBeVisible();

  await page.goto("/search?q=zzzznotfound");
  await expect(page.getByText('0 results for “zzzznotfound”')).toBeVisible();
});

test("unknown page shows the custom 404", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("mobile homepage has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Explore Technology. Discover Tomorrow." })).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test("tools directory supports filters and keeps the article archive accessible", async ({ page }) => {
  await page.goto("/ai-tools");
  await expect(page.getByRole("heading", { level: 1, name: "AI Tools Directory" })).toBeVisible();
  await page.getByRole("searchbox", { name: "Search tools" }).fill("zzzznotfound");
  await page.getByRole("combobox", { name: "Pricing" }).selectOption("free");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page).toHaveURL(/q=zzzznotfound&pricing=free/);
  await expect(page.getByText(/No tools match these filters|No tools have been published yet/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Read AI Tools articles" })).toHaveAttribute("href", "/category/ai-tools");
});

test("search handles repeated parameters and invalid pages", async ({ page }) => {
  const response = await page.goto("/search?q=AI&q=other&page=bad");
  expect(response?.status()).toBe(200);
  await expect(page.locator('input[name="q"]')).toHaveValue("AI");
  await expect(page.locator('a[href^="/article/"]').first()).toBeVisible();
});
