import { expect, test } from "@playwright/test";

test.skip(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!=="fixture1","Local CMS fixtures");

test("sitemap, navigation, metadata and references",async({page,request})=>{
  const xml=await (await request.get("/sitemap.xml")).text();
  const paths=new Set(Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g),m=>new URL(m[1]).pathname));
  await page.goto("/");
  for (const href of await page.locator('a[href^="/"]').evaluateAll(nodes=>nodes.map(a=>a.getAttribute("href")!))) paths.add(href);
  for (const path of [...paths,"/robots.txt","/opengraph-image","/apple-icon"]) {
    const result=await request.get(path);
    expect(result.status(),path).toBe(200);
  }
  await page.goto("/article/guide");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href",/article\/guide$/);
  await expect(page.getByRole("link",{name:"Fixture reference"})).toHaveAttribute("rel","noopener noreferrer");
  await expect(page.locator("article img").first()).toHaveJSProperty("complete",true);
});

test("directory filters, pagination and official link",async({page})=>{
  await page.goto("/ai-tools");
  await page.getByRole("link",{name:"Next",exact:true}).click();
  await expect(page).toHaveURL(/page=2/);
  await page.locator('[name="pricing"]').selectOption("free");
  await page.locator('[name="category"]').selectOption("Coding");
  await page.locator('[name="platform"]').selectOption("Web");
  await page.locator('[name="sort"]').selectOption("name");
  await page.getByRole("button",{name:"Apply"}).click();
  await expect(page.locator("main h2").filter({hasText:"Fixture"})).toHaveCount(1);
  await page.getByRole("heading",{name:"Fixture 0"}).click();
  await expect(page.getByText("Official website")).toHaveAttribute("href","https://example.invalid/");
  await page.goto("/ai-tools?q=impossible");
  await expect(page.getByText(/No matching tools/)).toBeVisible();
});

test("contact validation and theme persistence",async({page})=>{
  await page.goto("/contact");
  await page.getByRole("button",{name:"Send enquiry"}).click();
  expect(await page.locator("form :invalid").count()).toBeGreaterThan(0);
  await page.getByRole("button",{name:"Toggle dark mode"}).click();
  const theme=await page.evaluate(()=>localStorage.getItem("theme"));
  await page.reload();
  expect(await page.evaluate(()=>document.documentElement.classList.contains("dark"))).toBe(theme==="dark");
});

test("no horizontal overflow at launch widths",async({page})=>{
  test.setTimeout(120000);
  const errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  for (const path of ["/","/article/guide","/category/guides","/contact","/ai-tools","/search?q=AI"]) {
    await page.goto(path);
    for(const width of [320,360,375,390,414,768,1024,1280,1440,1920]){
      await page.setViewportSize({width,height:850});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth),path+" "+width).toBeLessThanOrEqual(width);
    }
  }
  expect(errors).toEqual([]);
});

test("consent gates metrics and excludes search content",async({page})=>{
  test.skip(process.env.NEXT_PUBLIC_VERCEL_METRICS!=="1","Analytics disabled");
  await page.route("**/_vercel/**",r=>r.fulfill({contentType:"application/javascript",body:""}));
  await page.goto("/search?q=private-query");
  await expect(page.locator("script[src*='_vercel']")).toHaveCount(0);
  await page.getByText("Allow analytics").click();
  const queue=()=>page.evaluate(()=>JSON.stringify((window as Window & {vaq?:unknown[]}).vaq??[]));
  await expect.poll(queue).toContain("search_used");
  expect(await queue()).not.toContain("private-query");
  expect((await queue()).match(/pageview/g)).toHaveLength(1);
});

test("search category, article sorting and share targets",async({page})=>{
  await page.goto("/search?q=AI");
  await page.getByLabel("Section",{exact:true}).selectOption("guides");
  await page.getByRole("button",{name:"Apply"}).click();
  await expect(page).toHaveURL(/category=guides/);
  await expect(page.locator('main a[href="/article/lab"]')).toHaveCount(0);
  await expect(page.locator('main a[href="/article/guide"]')).toBeVisible();
  await page.goto("/category/guides");
  await page.locator("#sort").selectOption("oldest");
  await page.getByRole("button",{name:"Apply"}).click();
  await expect(page).toHaveURL(/sort=oldest/);
  await page.goto("/article/guide");
  await expect(page.locator("[data-share]")).toHaveCount(4);
  for(const href of await page.locator("[data-share]").evaluateAll(nodes=>nodes.map(a=>a.getAttribute("href")!))){
    expect(decodeURIComponent(href)).toContain("/article/guide");
  }
});

test("analytics records event names without sending to a provider",async({page})=>{
  test.skip(process.env.NEXT_PUBLIC_VERCEL_METRICS!=="1","Analytics disabled");
  await page.addInitScript(()=>localStorage.setItem("metrics","yes"));
  await page.route("**/_vercel/**",r=>r.fulfill({contentType:"application/javascript",body:""}));
  const events=()=>page.evaluate(()=>JSON.stringify((window as Window & {vaq?:unknown[]}).vaq??[]));
  for(const [url,event,selector,action] of [
    ["/article/guide","article_view","[data-share]","share_click"],
    ["/category/guides","category_visit","main a[href*='kit.com']","newsletter_click"],
    ["/article/guide","article_view","a[href*='example.invalid']","outbound_click"],
    ["/ai-tools/tool0","pageview","[data-tool]","tool_click"],
  ]){
    await page.goto(url);
    await expect.poll(events).toContain(event);
    await page.locator(selector).first().evaluate(node=>{
      node.addEventListener("click",e=>e.preventDefault(),{once:true});
      node.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true}));
    });
    await expect.poll(events).toContain(action);
    expect(await events()).not.toContain("example.invalid");
  }
});
