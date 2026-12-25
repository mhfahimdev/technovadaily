import { expect, test } from "@playwright/test";

test("tablet menu and desktop navigation keep the same sections accessible", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/category/guides");
  const header = page.getByRole("banner");
  const sections = header.getByRole("navigation", { name: "Sections" });
  const subscribe = header.getByRole("link", { name: "Subscribe" });
  await expect(subscribe).toHaveAttribute("href", "https://technovadaily.kit.com/signup");
  await expect(page.getByRole("main").getByRole("link", { name: "Join free" })).toBeVisible();
  await header.getByRole("button", { name: "Open menu" }).click();
  await expect(sections.getByRole("link")).toHaveCount(8);
  await expect(sections.getByRole("link", { name: "Guides" })).toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Escape");
  await expect(sections).toHaveCount(0);
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(sections.getByRole("link")).toHaveCount(8);
  await expect(sections.getByRole("link", { name: "Guides" })).toBeVisible();
  const toggle = header.getByRole("button", { name: "Toggle dark mode" });
  const initial = await toggle.getAttribute("aria-pressed");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", String(initial !== "true"));
});
