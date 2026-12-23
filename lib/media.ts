import {
  createImageUrlBuilder,
  type SanityImageObject,
} from "@sanity/image-url";
import { getSanityConfig } from "./env";

export type CmsImage = SanityImageObject & { alt?: string; caption?: string };

export function imageUrl(image?: CmsImage, width = 1200, height?: number) {
  if (!image?.asset) return;
  const builder = createImageUrlBuilder(getSanityConfig());
  try {
    const source = builder.image(image).width(width).auto("format");
    return (height ? source.height(height) : source.fit("max")).url();
  } catch {
    // An invalid asset reference should not hide the article.
    return;
  }
}

export function safeLink(value?: string, allowEmail = false) {
  if (typeof value !== "string") return;
  if (/^https?:\/\//i.test(value) || (allowEmail && /^mailto:/i.test(value))) {
    return URL.canParse(value) ? value : undefined;
  }
}
