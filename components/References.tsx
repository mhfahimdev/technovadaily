import references from "@/content/references.json";
import { safeLink } from "@/lib/media";

export default function References({
  slug,
  sources,
}: {
  slug: string;
  sources?: { title: string; url: string }[];
}) {
  const defaults = Object.hasOwn(references, slug) ? references[slug as keyof typeof references] : [];
  const links = (sources?.length ? sources : defaults).filter((item) => item.title && safeLink(item.url));
  if (!links.length) return null;
  return (
    <section className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800" aria-label="References">
      <h2 className="text-xl font-bold">Sources and further reading</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        {links.map(({ title, url }) => (
          <li key={url}>
            <a href={url} className="text-blue-600 underline dark:text-blue-400">
              {title}
            </a>
          </li>
        ))}
      </ul>
      {slug === "samsung-exynos-2700-official" && !sources?.length && (
        <p className="mt-3 text-sm">
          Samsung lists the chip and its 2 nm process. We have not independently confirmed the reported start
          of mass production.
        </p>
      )}
    </section>
  );
}
