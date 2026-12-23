import { PortableText } from "@portabletext/react";
import { createImageUrlBuilder, type SanityImageObject } from "@sanity/image-url";
import { projectId, dataset } from "../env";
import { safeLink } from "../../lib/media";
import type { ArticleBlock } from "../../lib/articles";

type Picture = SanityImageObject & { alt?: string; caption?: string };
function Photo({ value }: { value?: Picture }) {
  if (!value?.asset) return null;
  const url = createImageUrlBuilder({ projectId, dataset }).image(value).width(960).fit("max").url();
  return (
    <figure style={{ margin: "1em 0" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt={value.alt ?? ""} src={url} style={{ width: "100%" }} />
      {value.caption && <figcaption>{value.caption}</figcaption>}
    </figure>
  );
}

export default function ArticlePreview({
  document,
}: {
  document: { displayed: { title?: string; excerpt?: string; mainImage?: Picture; body?: ArticleBlock[] } };
}) {
  const article = document.displayed;
  return (
    <article
      style={{ maxWidth: 720, margin: "auto", padding: 24, lineHeight: 1.7, overflowWrap: "anywhere" }}
    >
      <h1 style={{ lineHeight: 1.2 }}>{article.title || "Untitled article"}</h1>
      <p>{article.excerpt}</p>
      <Photo value={article.mainImage} />
      <PortableText
        value={article.body ?? []}
        components={{
          types: { imageWithAlt: Photo },
          marks: {
            link: ({ value, children }) => (
              <a href={safeLink(value?.href, true)} target="_blank" rel="noreferrer">
                {children}
              </a>
            ),
          },
        }}
      />
    </article>
  );
}
