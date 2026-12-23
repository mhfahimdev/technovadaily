import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});
it("uses a production hostname supplied by Vercel", async () => {
  vi.stubEnv("VERCEL_ENV", "production");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
  vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "publication.vercel.app");
  const { siteUrl, indexable } = await import("@/lib/site");
  expect(siteUrl).toBe("https://publication.vercel.app");
  expect(indexable).toBe(true);
});
it("prevents indexing previews even when given the production domain", async () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://publication.vercel.app");
  const { indexable } = await import("@/lib/site");
  expect(indexable).toBe(false);
});
it("keeps private protocols out of public social and contact links", async () => {
  vi.stubEnv("SOCIAL_URLS", "javascript:alert(1),https://example.org/profile");
  vi.stubEnv("CONTACT_EMAIL", "x@foo.example?bcc=someone");
  const { contactHref, socialLinks } = await import("@/lib/site");
  expect(contactHref).toContain("github.com/");
  expect(socialLinks.map((item) => item.href)).toEqual(["https://example.org/profile"]);
});
