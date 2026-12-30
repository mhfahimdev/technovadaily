import { describe, expect, it } from "vitest";
import { getContactConfig, getNewsletterConfig, getRedisConfig, integrationEnvironment } from "@/lib/integration-config";

const production = {
  UPSTASH_REDIS_REST_URL: "https://prod.redis.invalid", UPSTASH_REDIS_REST_TOKEN: "production-token",
  RESEND_API_KEY: "production-resend", CONTACT_FROM: "sender@example.invalid", CONTACT_TO: "editor@example.invalid",
  NEWSLETTER_ENABLED: "1", KIT_API_KEY: "production-kit", KIT_FORM_ID: "123",
};
const preview = {
  PREVIEW_INTEGRATION_WRITES_ENABLED: "1",
  PREVIEW_UPSTASH_REDIS_REST_URL: "https://preview.redis.invalid", PREVIEW_UPSTASH_REDIS_REST_TOKEN: "preview-token",
  PREVIEW_RESEND_API_KEY: "preview-resend", PREVIEW_CONTACT_FROM: "preview@example.invalid", PREVIEW_CONTACT_TO: "test@example.invalid",
  PREVIEW_NEWSLETTER_ENABLED: "1", PREVIEW_KIT_API_KEY: "preview-kit", PREVIEW_KIT_FORM_ID: "456",
};

describe("integration credential isolation", () => {
  it("preserves production configuration and requires all contact credentials", () => {
    const env = { ...production, VERCEL_ENV: "production" };
    expect(integrationEnvironment(env)).toBe("production");
    expect(getRedisConfig(env)).toEqual({url:production.UPSTASH_REDIS_REST_URL,token:production.UPSTASH_REDIS_REST_TOKEN});
    expect(getContactConfig(env)).toEqual({key:production.RESEND_API_KEY,from:production.CONTACT_FROM,to:production.CONTACT_TO});
    expect(getNewsletterConfig(env)).toEqual({key:production.KIT_API_KEY,id:production.KIT_FORM_ID});
    expect(getContactConfig({...env, RESEND_API_KEY:undefined})).toBeNull();
  });

  it.each(["preview", "development", undefined])("fails closed for %s with inherited production credentials", scope => {
    const env = {...production, VERCEL_ENV:scope, NODE_ENV:"production"};
    expect(getRedisConfig(env)).toBeNull();
    expect(getContactConfig(env)).toBeNull();
    expect(getNewsletterConfig(env)).toBeNull();
  });

  it("requires explicit preview opt-in and never falls back to a missing preview key", () => {
    const env = {...production, ...preview, VERCEL_ENV:"preview"};
    expect(getRedisConfig(env)).toEqual({url:preview.PREVIEW_UPSTASH_REDIS_REST_URL,token:preview.PREVIEW_UPSTASH_REDIS_REST_TOKEN});
    expect(getContactConfig(env)?.key).toBe(preview.PREVIEW_RESEND_API_KEY);
    expect(getNewsletterConfig(env)?.id).toBe(preview.PREVIEW_KIT_FORM_ID);
    expect(getRedisConfig({...env,PREVIEW_INTEGRATION_WRITES_ENABLED:"0"})).toBeNull();
    expect(getContactConfig({...env,PREVIEW_RESEND_API_KEY:undefined})).toBeNull();
    expect(getNewsletterConfig({...env,PREVIEW_KIT_FORM_ID:undefined})).toBeNull();
  });

  it("rejects a preview duplicating an inherited legacy endpoint, token, key or form", () => {
    const env = {...production, ...preview, VERCEL_ENV:"preview"};
    expect(getRedisConfig({...env, PREVIEW_UPSTASH_REDIS_REST_URL:production.UPSTASH_REDIS_REST_URL})).toBeNull();
    expect(getRedisConfig({...env, PREVIEW_UPSTASH_REDIS_REST_TOKEN:production.UPSTASH_REDIS_REST_TOKEN})).toBeNull();
    expect(getContactConfig({...env, PREVIEW_RESEND_API_KEY:production.RESEND_API_KEY})).toBeNull();
    expect(getNewsletterConfig({...env, PREVIEW_KIT_FORM_ID:production.KIT_FORM_ID})).toBeNull();
    expect(getNewsletterConfig({...env, PREVIEW_KIT_API_KEY:production.KIT_API_KEY})).toBeNull();
  });

  it("requires separately scoped development credentials rather than preview configuration", () => {
    const env = {...production, ...preview, VERCEL_ENV:"development"};
    expect(getRedisConfig(env)).toBeNull();
    const local = {...env, DEVELOPMENT_INTEGRATION_WRITES_ENABLED:"1",
      DEVELOPMENT_UPSTASH_REDIS_REST_URL:"https://dev.redis.invalid", DEVELOPMENT_UPSTASH_REDIS_REST_TOKEN:"dev-token"};
    expect(getRedisConfig(local)).toEqual({url:"https://dev.redis.invalid",token:"dev-token"});
    expect(getContactConfig(local)).toBeNull();
    expect(getNewsletterConfig(local)).toBeNull();
  });
});
