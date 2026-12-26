import Image from "next/image";
import type { ArticleImage } from "@/lib/articles";
import { frame, external } from "@/lib/media";

export function Credit({image}: {image?: ArticleImage}) {
  const url = external(image?.sourceUrl);
  if (!image?.caption && !image?.credit && !url) return null;
  return <figcaption className="mt-2 text-sm">{image?.caption} {image?.credit} {url && <a className="underline" href={url} rel="noopener noreferrer">Image source</a>}</figcaption>;
}

const covers = new Set([
  "ai-note-taking-tools-compared",
  "anthropic-launches-claude-opus-56-sonnet-56",
  "canva-free-vs-paid",
  "claude-free-plan-review",
  "eu-fines-tiktok-addictive-design",
  "google-gemini-helium",
  "how-to-choose-wireless-earbuds",
  "humanoid-robots-realistic-timeline",
  "iphone-vs-android-2027",
  "kit-free-plan-review",
  "openai-voyager-programme-invite-only",
  "samsung-exynos-2700-official",
  "satellite-internet-normal-phones",
  "windows-vs-mac-beginners",
  "ai-image-generators-compared",
  "future-tech-to-watch-in-2027",
  "how-to-start-a-tech-blog-in-2027",
  "remote-work-gadgets-that-actually-help",
  "smart-home-for-beginners",
  "what-is-a-headless-cms-sanity-explained",
  "chatgpt-vs-gemini-vs-claude",
  "how-to-choose-a-budget-smartphone",
  "10-free-ai-tools-worth-trying-in-2027",
  "what-is-an-ai-agent",
  "welcome-to-technovadaily"
]);

export default function Cover({image, slug, lead=false}: {slug?: string; image?: ArticleImage; lead?: boolean}) {
  const cover = slug && covers.has(slug) ? `/covers/${slug}.svg` : undefined;
  const photo = cover ? undefined : frame(image);
  return <figure className="mb-5">
    <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
      <Image fill src={cover || photo?.src || "/cover.svg"} alt={photo ? image?.alt || "" : ""}
        loading={lead ? "eager" : "lazy"} fetchPriority={lead ? "high" : "auto"} sizes={lead ? "(max-width: 1024px) 95vw, 1152px" : "(max-width: 768px) 95vw, 400px"} className="object-cover" />
    </div>
    {lead && photo && <Credit image={image}/>}
  </figure>;
}
