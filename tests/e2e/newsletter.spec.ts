import {expect,test} from "@playwright/test";

test("Kit handoff stays on the approved hosted form", async ({page})=>{
  await page.context().route("https://technovadaily.kit.com/**", route=>route.fulfill({status:200,body:"Mock hosted signup"}));
  await page.goto("/category/guides");
  const section=page.getByRole("region",{name:"TechNovaDaily newsletter"});
  const link=section.getByRole("link",{name:/^(Join free|Alternative signup)$/});
  await expect(link).toHaveAttribute("href","https://technovadaily.kit.com/signup");
  const opened=page.waitForEvent("popup");
  await link.click();
  await expect((await opened).locator("body")).toContainText("Mock hosted signup");
});

test("newsletter has one primary action and no overflow in either theme",async({page})=>{
  await page.goto("/category/guides");
  const section=page.getByRole("region",{name:"TechNovaDaily newsletter"});
  await expect(section.getByRole("heading",{name:"The future. Delivered weekly."})).toBeVisible();
  const form=section.locator("form");
  const direct=(await form.count())>0;
  const primary=direct?section.getByRole("button",{name:"Subscribe for free"}):section.getByRole("link",{name:"Join free",exact:true});
  await expect(primary).toHaveCount(1);
  await expect(section.getByRole("link",{name:"Privacy policy"})).toHaveAttribute("href","/privacy");
  if(direct){
    await expect(section.getByRole("link",{name:"Alternative signup"})).toBeVisible();
    await expect(section.getByRole("link",{name:"Join free",exact:true})).toHaveCount(0);
    await expect(form.getByLabel("Email address")).toHaveAttribute("required","");
    await expect(form.getByRole("checkbox")).toHaveAttribute("required","");
    await expect(form.getByRole("checkbox")).not.toBeChecked();
  }
  for(const theme of ["light","dark"]){
    await page.evaluate(theme=>document.documentElement.classList.toggle("dark",theme==="dark"),theme);
    for(const width of [320,375,414,768,1024,1440]){
      await page.setViewportSize({width,height:900});
      await expect(primary).toBeVisible();
      expect(await section.evaluate(el=>el.scrollWidth)).toBeLessThanOrEqual(await section.evaluate(el=>el.clientWidth));
      const rect=await primary.boundingBox();
      expect(rect?.height??0).toBeGreaterThanOrEqual(44);
      if(width<=414&&direct){
        const field=await form.getByLabel("Email address").boundingBox();
        expect(Math.abs((rect?.width??0)-(field?.width??0))).toBeLessThanOrEqual(1);
      }
    }
  }
});
