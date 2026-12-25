import { Credit } from "./Cover";
import { frame, external } from "@/lib/media";
import Image from "next/image";
import { PortableText, toPlainText } from "@portabletext/react";
import { headingId, type ArticleBlock, type ArticleImage } from "@/lib/articles";

export function Figure({ image }: { image: ArticleImage }) {
  const photo = frame(image, false);
  if (!photo) return null;
  return (
    <figure className="my-6">
      <Image {...photo} alt={image.alt ?? ""}
        sizes="(max-width: 800px) 94vw, 768px" className="h-auto rounded-xl" />
      <Credit image={image} />
    </figure>
  );
}

export default function ArticleBody({ body = [] }: { body?: ArticleBlock[] | null }) {
  const linked = (body ?? []).map(block => {
    if (block._type !== "block") return block;
    const markDefs = [...(block.markDefs ?? [])];
    const children = block.children.flatMap((span, index) => {
      if (span._type !== "span" || typeof span.text !== "string" || span.marks?.length || !span.text.includes("http")) return [span];
      return span.text.split(/(https?:\/\/[^\s<>"]*[^\s<>".,;:)!?])/gi).map((text: string, part: number) => {
        const key = "url-" + index + "-" + part;
        const href = part % 2 && external(text);
        if (href) markDefs.push({_key:key, _type:"link", href});
        return {...span, text, _key:key, marks:href ? [key] : []};
      });
    });
    return {...block, markDefs, children};
  });
  const ids = new Map<string, string>();
  const used = new Set<string>();
  const headings = [];
  for (const block of body ?? []) {
    if (block._type !== "block" || block.style !== "h2" || !block._key) continue;
    const text = toPlainText(block).trim();
    if (!text) continue;
    const base = headingId(text) || "section";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    ids.set(block._key, id);
    headings.push({ id, text });
  }

  return <>
    {headings.length > 1 && (
      <nav aria-label="Table of contents" className="mt-8 rounded-2xl bg-slate-50 p-5 dark:bg-slate-900">
        <h2 className="font-black">In this article</h2>
        <ul className="mt-3 space-y-2">
          {headings.map(({ id, text }) => <li key={id}><a href={`#${id}`} className="text-blue-600 dark:text-blue-300 hover:underline">{text}</a></li>)}
        </ul>
      </nav>
    )}
    <div className="mt-8 space-y-5 text-lg leading-8 wrap-anywhere text-slate-800 dark:text-slate-200 [&_ol]:list-decimal [&_ul]:list-disc [&_ol]:pl-6 [&_ul]:pl-6">
      <PortableText value={linked} components={{
        types: { imageWithAlt: ({ value }) => <Figure image={value} /> },
        block: {
          h2: ({ value, children }) => <h2 id={ids.get(value._key ?? "")} className="scroll-mt-60 pt-4 text-3xl font-black">{children}</h2>,
          h3: ({ children }) => <h3 className="text-2xl font-bold">{children}</h3>,
          blockquote: ({ children }) => <blockquote className="border-l-4 border-blue-600 pl-4 italic">{children}</blockquote>,
        },
        marks: {
          link: ({ value, children }) => typeof value?.href === "string" && (/^(https?:\/\/|mailto:)/i.test(value.href) || /^\/(?!\/)[a-z0-9\-\/_?=&%#]*$/i.test(value.href))
            ? <a className="underline" rel="noopener noreferrer" href={value.href}>{children}</a> : <>{children}</>,
        },
      }} />
    </div>
  </>;
}
