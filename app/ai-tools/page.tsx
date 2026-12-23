import Link from "next/link";
import SanityImage from "@/components/SanityImage";
import { getTools, filterTools } from "@/lib/articles";
import { safeLink } from "@/lib/media";
import { siteOgImage } from "@/lib/site";

const title = "AI Tools Directory";
const description = "Discover AI tools by task, feature and pricing.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/ai-tools" },
  openGraph: { title, description, url: "/ai-tools", images: [siteOgImage] },
  twitter: {
    title,
    description,
    images: [siteOgImage],
    card: "summary_large_image",
  },
};

const prices: Record<string, string> = {
  free: "Free",
  freemium: "Freemium",
  paid: "Paid",
  trial: "Free trial",
};

export default async function Directory({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { q, pricing } = await searchParams;
  const term = typeof q === "string" ? q : "";
  const price =
    typeof pricing === "string" && Object.hasOwn(prices, pricing)
      ? pricing
      : "";
  const tools = await getTools();
  const matches = filterTools(tools, term, price);
  return (
    <section className="py-10">
      <h1 className="text-4xl font-black">{title}</h1>
      <p className="mt-3">
        {description}{" "}
        <Link className="text-blue-600 underline" href="/category/ai-tools">
          Read AI Tools articles
        </Link>
      </p>
      <form
        className="my-8 flex flex-wrap items-center gap-3"
        action="/ai-tools"
      >
        <input
          type="search"
          name="q"
          aria-label="Search tools"
          placeholder="Search tools or tasks"
          defaultValue={term}
          className="min-w-0 flex-1 rounded-xl border p-3"
        />
        <select
          name="pricing"
          aria-label="Pricing"
          defaultValue={price}
          className="rounded-xl border bg-white p-3 dark:bg-slate-900"
        >
          <option value="">All pricing</option>
          {Object.entries(prices).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        <button className="rounded-xl bg-blue-600 px-5 py-3 font-bold text-white">
          Search
        </button>
        <Link href="/ai-tools" className="underline">
          Reset
        </Link>
      </form>
      {!matches.length && (
        <p>
          {tools.length
            ? "No tools match these filters."
            : "No tools have been published yet."}
        </p>
      )}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {matches.map((tool) => {
          const href = safeLink(tool.website);
          return (
            <article
              key={tool.slug}
              className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800"
            >
              <SanityImage
                image={tool.logo}
                fallback={tool.title}
                variant="logo"
              />
              <h2 className="text-xl font-bold">{tool.title}</h2>
              <p className="my-2 text-sm font-medium">
                {[
                  tool.category,
                  tool.pricing &&
                    Object.hasOwn(prices, tool.pricing) &&
                    prices[tool.pricing],
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <p>{tool.excerpt}</p>
              {!!tool.features?.length && (
                <p className="mt-3 text-sm">{tool.features.join(" · ")}</p>
              )}
              {!!tool.useCases?.length && (
                <p className="mt-3 text-sm">
                  Best for {tool.useCases.join(", ")}
                </p>
              )}
              {href && (
                <a
                  className="mt-4 inline-block font-semibold text-blue-600 hover:underline"
                  href={href}
                >
                  Visit {tool.title} ↗
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
