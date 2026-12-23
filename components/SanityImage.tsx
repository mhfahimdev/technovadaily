import Image from "next/image";
import { articleCover } from "@/lib/covers";
import { imageUrl, type CmsImage } from "@/lib/media";

export default function SanityImage({
  articleSlug,
  image,
  fallback,
  variant = "body",
}: {
  articleSlug?: string;
  image?: CmsImage;
  fallback: string;
  variant?: "card" | "body" | "hero" | "logo";
}) {
  const logo = variant === "logo";
  const card = variant === "card";
  const source = (width: number) =>
    imageUrl(image, width, card ? (width * 9) / 16 : undefined);
  const src = source(logo ? 128 : card ? 768 : 1536);
  if (!src) {
    const cover = articleSlug && articleCover(articleSlug);
    if (!cover) return null;
    return (
      <Image
        {...cover}
        width={1600}
        height={900}
        alt={cover.alt}
        className="my-5 h-auto w-full rounded-xl"
        sizes={
          card
            ? "(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
            : "(min-width: 1152px) 1100px, 100vw"
        }
        loading={variant === "hero" ? "eager" : "lazy"}
      />
    );
  }
  return (
    <figure className={logo ? "mb-4" : "my-5"}>
      {/* Sanity serves the responsive variants directly with format negotiation. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={image?.alt?.trim() || fallback}
        srcSet={
          logo
            ? undefined
            : (card ? [384, 768] : [480, 960, 1536])
                .map((w) => source(w) + " " + w + "w")
                .join(", ")
        }
        sizes={
          logo
            ? undefined
            : card
              ? "(min-width: 768px) 33vw, 100vw"
              : "(min-width: 800px) 768px, 100vw"
        }
        loading={variant === "hero" ? "eager" : "lazy"}
        className={
          logo
            ? "size-14 object-contain"
            : "w-full rounded-xl " + (card ? "aspect-video object-cover" : "")
        }
      />
      {!card && !logo && image?.caption && (
        <figcaption className="mt-2 text-sm text-slate-500">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}
