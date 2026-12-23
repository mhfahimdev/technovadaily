import { getSiteUrl } from "./env";

const deploymentHost =
  process.env.VERCEL_ENV === "production"
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL
    : process.env.VERCEL_URL;

export const siteUrl = getSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || (deploymentHost && "https://" + deploymentHost),
);
export const indexable =
  process.env.VERCEL_ENV !== "preview" &&
  siteUrl.startsWith("https://") &&
  !/\.(example|example\.com|localhost)$/.test(new URL(siteUrl).hostname);
export const siteName = "TechNovaDaily";
export const siteDescription =
  "Clear, practical coverage of artificial intelligence, technology, gadgets, reviews, AI tools and future tech.";
export const siteLogo = "/logo.svg";
export const siteOgImage = "/og-image.svg";
export const contactEmail = process.env.CONTACT_EMAIL?.trim();
export const contactHref =
  contactEmail && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(contactEmail)
    ? "mailto:" + contactEmail
    : "https://github.com/mhfahimdev/technovadaily/issues/new";
export const socialLinks = (process.env.SOCIAL_URLS ?? "").split(",").flatMap((raw) => {
  try {
    const url = new URL(raw.trim());
    return url.protocol === "https:" && !url.username && !url.password ? [url] : [];
  } catch {
    return [];
  }
});
