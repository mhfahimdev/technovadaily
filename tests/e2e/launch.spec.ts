import { test, expect } from "@playwright/test";

test("mobile navigation closes on Escape and theme persists", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Sections" });
  await menu.click();
  await expect(page.locator("#sections")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(page.locator("#sections")).toBeHidden();
  await page.getByRole("button", { name: "Toggle dark mode" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("newsletter validates consent and reports Kit failure and success without sending mail", async ({
  page,
}) => {
  let requests = 0;
  await page.route("https://app.kit.com/**", (route) => {
    requests++;
    return route.fulfill({
      status: requests === 1 ? 422 : 200,
      json: { status: requests === 1 ? "error" : "success" },
      headers: { "access-control-allow-origin": "*" },
    });
  });
  await page.goto("/");
  const join = page.getByRole("button", { name: "Join free" });
  const email = page.getByLabel("Email address");
  await email.fill("bad");
  await join.click();
  await expect(email).toBeFocused();
  await email.fill("editor@example.org");
  await join.click();
  await expect(page.getByRole("checkbox")).toBeFocused();
  expect(requests).toBe(0);
  await page.getByRole("checkbox").check();
  await join.click();
  await expect(page.getByText(/couldn’t confirm your signup/)).toBeVisible();
  await join.click();
  await expect(page.getByText(/Check your inbox for the next step/)).toBeVisible();
  expect(requests).toBe(2);
});

test("homepage preview, responsive images and reference links", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /Explore all tools/ })).toHaveAttribute("href", "/ai-tools");
  await page
    .locator("main img")
    .first()
    .evaluate((img: HTMLImageElement) => img.decode());
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(
      1,
    );
  }
  await page.goto("/article/what-is-an-ai-agent");
  await expect(page.locator('article a[href*="ibm.com"]').first()).toBeVisible();
  const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
  expect(canonical).toMatch(/\/article\/what-is-an-ai-agent$/);
  const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(schemas.flatMap((s) => [JSON.parse(s)].flat().map((item) => item["@type"]))).toEqual(
    expect.arrayContaining(["Organization", "Article", "BreadcrumbList"]),
  );
});

test("contact destination, sitemap and robots are available", async ({ page, request }) => {
  await page.goto("/contact");
  await expect(page.locator("main a").first()).toHaveAttribute(
    "href",
    /^(mailto:|https:\/\/github.com\/mhfahimdev\/technovadaily\/issues)/,
  );
  const sitemap = await request.get("/sitemap.xml");
  const robots = await request.get("/robots.txt");
  expect(sitemap.ok() && robots.ok()).toBe(true);
  expect(await sitemap.text()).toContain("/ai-tools</loc>");
  expect(await robots.text()).toMatch(/Disallow: \/|Sitemap: https:/);
});
