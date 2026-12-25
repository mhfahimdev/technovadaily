import { expect, test } from "@playwright/test";

test("saving and removing a story persists across page loads", async ({
  page,
}) => {
  await page.goto("/");
  const main = page.getByRole("main");
  const links = await main
    .locator('a[href^="/article/"]')
    .evaluateAll((nodes) => nodes.map((a) => a.getAttribute("href")));
  expect(new Set(links).size).toBe(links.length);
  const save = main.getByRole("button", { name: /Save article:/ }).first();
  await save.click();
  await expect(save).toHaveAttribute("aria-pressed", "true");
  await page.goto("/bookmarks");
  await expect(main.locator('a[href^="/article/"]')).toHaveAttribute(
    "href",
    links[0]!,
  );
  await main.getByRole("button", { name: /Save article:/ }).click();
  await page.reload();
  await expect(main.getByText(/No saved articles yet/)).toBeVisible();
});
