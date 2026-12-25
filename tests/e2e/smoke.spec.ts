import { expect, test } from "@playwright/test";

test("homepage shows the brand, lead story and categories", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Explore Technology. Discover Tomorrow." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Trending Now" })).toBeVisible();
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
  await expect(page.getByRole("heading", { name: /Results for/ })).toBeVisible();
  await expect(page.getByText(/articles? found\./)).toBeVisible();
  await expect(page.locator('a[href^="/article/"]').first()).toBeVisible();

  await page.getByLabel("Sort", { exact: true }).selectOption("oldest");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page).toHaveURL(/sort=oldest/);
  await page.locator('main a[href*="tag=guides"]').click();
  await expect(page).toHaveURL(/tag=guides/);

  await page.goto("/search?q=zzzznotfound");
  await expect(page.getByText("0 articles found.")).toBeVisible();
});

test("search overlay picks, chips, back, outside tap and submit", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Search articles" }).click();
  const dialog = page.getByRole("dialog", { name: "Search articles" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Editor’s picks" })).toBeVisible();
  await expect(dialog.getByRole("link", { name: /AI guide/ })).toBeVisible();
  await dialog.getByRole("button", { name: "AI", exact: true }).click();
  await expect(dialog.getByRole("searchbox", { name: "Search articles" })).toHaveValue("AI");
  await expect(dialog.getByRole("heading", { name: "Suggestions" })).toBeVisible();
  await page.goBack();
  await expect(dialog).toHaveCount(0);
  await expect(page).toHaveURL(/\/$/);
  await page.getByRole("button", { name: "Search articles" }).click();
  await page.mouse.click(5, 5);
  await expect(dialog).toHaveCount(0);
  await page.getByRole("button", { name: "Search articles" }).click();
  await dialog.getByRole("searchbox", { name: "Search articles" }).fill("AI");
  await dialog.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page).toHaveURL(/\/search\?q=AI/);
});

test("ai tools directory and reviews category load", async ({ page }) => {
  await page.goto("/ai-tools");
  await expect(page.getByRole("heading", { name: "AI tools directory" })).toBeVisible();
  await page.goto("/category/reviews");
  await expect(page.getByRole("heading", { name: "Reviews", exact: true })).toBeVisible();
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
