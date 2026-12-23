import { PortableText } from "@portabletext/react";
import { headingId, type ArticleBlock } from "@/lib/articles";
import { safeLink } from "@/lib/media";
import SanityImage from "./SanityImage";

export function heading(block: { _key?: string; children?: object[] }) {
  const text =
    block.children
      ?.map((child) => ("text" in child ? child.text : ""))
      .join("") ?? "";
  return { text, id: headingId(text) || block._key };
}

export default function RichText({ body }: { body?: ArticleBlock[] }) {
  return (
    <div className="mt-8 space-y-5 text-lg leading-8 text-slate-800 dark:text-slate-200">
      <PortableText
        value={body ?? []}
        components={{
          types: {
            imageWithAlt: ({ value }) => (
              <SanityImage image={value} fallback="" />
            ),
          },
          block: {
            h2: ({ value, children }) => (
              <h2
                id={heading(value).id}
                className="scroll-mt-28 pt-4 text-3xl font-black"
              >
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="pt-3 text-2xl font-bold">{children}</h3>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-4 border-blue-500 pl-5 italic">
                {children}
              </blockquote>
            ),
          },
          list: {
            bullet: ({ children }) => (
              <ul className="list-disc pl-6">{children}</ul>
            ),
            number: ({ children }) => (
              <ol className="list-decimal pl-6">{children}</ol>
            ),
          },
          marks: {
            link: ({ value, children }) => {
              const href = safeLink(value?.href, true);
              return href ? (
                <a className="text-blue-600 underline" href={href}>
                  {children}
                </a>
              ) : (
                <>{children}</>
              );
            },
          },
        }}
      />
    </div>
  );
}
