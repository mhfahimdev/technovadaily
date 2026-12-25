import Image from "next/image";
import type { ArticleImage } from "@/lib/articles";
import { frame, external } from "@/lib/media";

export function Credit({ image }: { image?: ArticleImage }) {
  const url = external(image?.sourceUrl);
  if (!image?.caption && !image?.credit && !url) return null;
  return (
    <figcaption className="mt-2 text-sm">
      {image?.caption} {image?.credit}{" "}
      {url && (
        <a className="underline" href={url} rel="noopener noreferrer">
          Image source
        </a>
      )}
    </figcaption>
  );
}

export default function Cover({
  image,
  slug,
  lead = false,
}: {
  image?: ArticleImage;
  slug: string;
  lead?: boolean;
}) {
  const photo = frame(image);
  const variant =
    Array.from(slug).reduce(
      (sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0,
      0,
    ) % 6;
  return (
    <figure className="mb-3">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-100">
        <Image
          fill
          src={photo?.src || `/signal-${variant}.svg`}
          alt={photo ? image?.alt || "" : ""}
          loading={lead ? "eager" : "lazy"}
          fetchPriority={lead ? "high" : "auto"}
          sizes={
            lead
              ? "(max-width: 1024px) 95vw, 768px"
              : "(max-width: 768px) 95vw, 400px"
          }
          className="object-cover"
        />
      </div>
      {lead && photo && <Credit image={image} />}
    </figure>
  );
}
