import {expect,test} from "@playwright/test";

test("Kit handoff stays on the approved hosted form", async ({page})=>{
  await page.context().route("https://technovadaily.kit.com/**", route=>route.fulfill({status:200,body:"Mock hosted signup"}));
  await page.goto("/category/guides");
  const link=page.getByRole("main").getByRole("link",{name:"Join free"});
  await expect(link).toHaveAttribute("href","https://technovadaily.kit.com/signup");
  const opened=page.waitForEvent("popup");
  await link.click();
  await expect((await opened).locator("body")).toContainText("Mock hosted signup");
});
