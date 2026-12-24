import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it("keeps Vercel previews off search engines and uses their own host", async () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  vi.stubEnv("VERCEL_URL", "preview.vercel.app");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://production.vercel.app");
  const site = await import("@/lib/site");
  expect(site.siteUrl).toBe("https://preview.vercel.app");
  expect(site.indexable).toBe(false);
});

it("uses the production domain when no override exists", async () => {
  vi.stubEnv("VERCEL_ENV", "production");
  vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "production.vercel.app");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
  const site = await import("@/lib/site");
  expect(site.siteUrl).toBe("https://production.vercel.app");
  expect(site.indexable).toBe(true);
});
