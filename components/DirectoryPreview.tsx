import Link from "next/link";
import { getTools } from "@/lib/articles";

export default async function DirectoryPreview() {
  const tools = await getTools().catch(() => []);
  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-3xl font-black">AI Tools directory</h2>
        <Link href="/ai-tools" className="font-semibold text-blue-600 hover:underline">
          Explore all tools →
        </Link>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {tools.slice(0, 3).map((tool) => (
          <Link
            key={tool.slug}
            href={"/ai-tools?q=" + encodeURIComponent(tool.title)}
            className="rounded-2xl border border-slate-200 p-5 hover:border-blue-600 dark:border-slate-700"
          >
            <h3 className="font-bold">{tool.title}</h3>
            <p className="mt-2 text-sm leading-6">{tool.excerpt}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
