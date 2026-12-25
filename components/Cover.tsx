import Image from "next/image";
import type { ArticleImage } from "@/lib/articles";
import { frame, external } from "@/lib/media";

export function Credit({image}: {image?: ArticleImage}) {
  const url = external(image?.sourceUrl);
  if (!image?.caption && !image?.credit && !url) return null;
  return <figcaption className="mt-2 text-sm">{image?.caption} {image?.credit} {url && <a className="underline" href={url} rel="noopener noreferrer">Image source</a>}</figcaption>;
}

export default function Cover({image, lead=false}: {image?: ArticleImage; lead?: boolean}) {
  const photo = frame(image);
  return <figure className="mb-5">
    <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
      <Image fill src={photo?.src || "/cover.svg"} alt={photo ? image?.alt || "" : ""}
        loading={lead ? "eager" : "lazy"} fetchPriority={lead ? "high" : "auto"} sizes={lead ? "(max-width: 1024px) 95vw, 1152px" : "(max-width: 768px) 95vw, 400px"} className="object-cover" />
    </div>
    {lead && photo && <Credit image={image}/>}
  </figure>;
}
