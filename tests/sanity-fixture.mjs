// Preload only in isolated builds. Execute the site's real GROQ against local documents.
import { evaluate, parse } from "groq-js";

const reference = (_ref) => ({ _type: "reference", _ref });
const slug = (current) => ({ current, _type: "slug" });
const dataset = [
  { _id: "author", _type: "author", name: "Ada Editor", slug: slug("ada") },
  { _id: "guides", _type: "category", title: "Guides", slug: slug("guides") },
  { _id: "labs", _type: "category", title: "Labs", slug: slug("labs") },
  { _id: "tag", _type: "tag", title: "Robotics", slug: slug("robotics") },
  ...["guide", "lab", "future", "draft"].map((id) => ({
    _id: id, _type: "article", slug: slug(id), title: `AI ${id}`, excerpt: "Research </script> notes",
    status: id === "draft" ? "draft" : "published",
    publishedAt: id === "future" ? "2099-01-01T00:00:00Z" : "2024-01-01T00:00:00Z",
    category: reference(id === "lab" ? "labs" : "guides"), author: reference("author"),
    tags: [reference("tag")], seo: { title: `Research ${id}` }, readingTime: 4,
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
