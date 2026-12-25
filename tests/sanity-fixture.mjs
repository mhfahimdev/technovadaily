// Preload only in isolated builds. Execute the site's real GROQ against local documents.
import { evaluate, parse } from "groq-js";

const reference = (_ref) => ({ _type: "reference", _ref });
const slug = (current) => ({ current, _type: "slug" });
const dataset = [
  ...Array.from({length:13},(_,i)=>({
    _id:"tool"+i, _type:"aiTool", title:"Fixture "+i, slug:slug("tool"+i),
    status:"published",publishedAt:"2024-01-01T00:00:00Z",excerpt:"Test listing",
    toolCategory:"Coding", platforms:["Web"], pricing:i?"paid":"free", featured:i===0,
    website:"https://example.invalid/",
  })),
  { _id: "author", _type: "author", name: "Ada Editor", slug: slug("ada"), bio: "Fixture editor." },
  { _id: "reviewer", _type: "author", name: "Rae Reviewer", slug: slug("rae"), bio: "Reviews only." },
  { _id: "review1", _type: "review", slug: slug("fixture-review"), title: "Fixture Review", productName: "Fixture", excerpt: "Tested fixture.", status: "published", publishedAt: "2024-01-02T00:00:00Z", author: reference("reviewer"), body: [] },
  { _id: "guides", _type: "category", title: "Guides", slug: slug("guides") },
  { _id: "labs", _type: "category", title: "Labs", slug: slug("labs") },
  { _id: "tag", _type: "tag", title: "Robotics", slug: slug("robotics") },
  ...["guide", "lab", "future", "draft"].map((id) => ({
    _id: id, _type: "article", slug: slug(id), title: `AI ${id}`, excerpt: "Research </script> notes",
    status: id === "draft" ? "draft" : "published",
    publishedAt: id === "future" ? "2099-01-01T00:00:00Z" : "2024-01-01T00:00:00Z",
    category: reference(id === "lab" ? "labs" : "guides"), author: reference("author"),
    tags: [reference("tag")], seo: { title: `Research ${id}` }, readingTime: 4,
    sources:[{_key:"reference",title:"Fixture reference",url:"https://example.invalid/source",publisher:"Fixture"}],
    body: ["h2", "normal", "h2"].map((style, i) => ({
      _type: "block", style, _key: String(i),
      children: [{ _type: "span", _key: "s", text: "Findings", marks: ["strong"] }],
    })),
  })),
];

const original = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = new URL(input instanceof Request ? input.url : input);
  if (url.hostname !== "fixture1.apicdn.sanity.io") return original(input, init);
  if (!url.pathname.endsWith("/data/query/test") || url.searchParams.get("perspective") !== "published") {
    throw new Error("Unexpected Sanity request");
  }
  const params = {};
  for (const [key, value] of url.searchParams) {
    if (key.startsWith("$")) params[key.slice(1)] = JSON.parse(value);
  }
  const result = await evaluate(parse(url.searchParams.get("query")), { dataset, params });
  return Response.json({ result: await result.get() });
};
