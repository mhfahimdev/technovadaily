import { getSiteUrl } from "./env";

const preview = process.env.VERCEL_ENV === "preview";
const host = preview ? process.env.VERCEL_URL : process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = getSiteUrl(
  (!preview && process.env.NEXT_PUBLIC_SITE_URL?.trim()) || (host ? `https://${host}` : ""),
);
export const indexable = !preview && siteUrl.startsWith("https://") &&
  !/(^|\.)(example\.com|localhost|example)$/.test(new URL(siteUrl).hostname);
export const siteName = "TechNovaDaily";
export const siteDescription = "Clear, practical coverage of artificial intelligence, technology, gadgets, reviews, AI tools and future tech.";
export const siteLogo = "/logo.svg";
export const siteOgImage = "/opengraph-image";
