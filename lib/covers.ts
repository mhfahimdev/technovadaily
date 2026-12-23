import covers from "@/content/covers.json";
import { imageUrl, type CmsImage } from "./media";

export function articleCover(slug: string) {
  if (!Object.hasOwn(covers, slug)) return;
  return {
    src: `/covers/${slug}.webp`,
    alt: covers[slug as keyof typeof covers],
  };
}

export function articleImageUrl(
  article: { slug: string; mainImage?: CmsImage },
  height?: number,
) {
  return (
    imageUrl(article.mainImage, 1200, height) ?? articleCover(article.slug)?.src
  );
}
