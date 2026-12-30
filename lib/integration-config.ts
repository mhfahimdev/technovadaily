// Provider credentials are server-only. Non-production deployments must opt in
// and supply their own scoped configuration; legacy production keys never fall back.
type Environment = Record<string, string | undefined>;
type IntegrationEnvironment = "production" | "preview" | "development";

export function integrationEnvironment(env: Environment = process.env): IntegrationEnvironment {
  if (env.VERCEL_ENV === "production") return "production";
  if (env.VERCEL_ENV === "preview") return "preview";
  return "development";
}

function scopedValue(key: string, env: Environment) {
  const scope = integrationEnvironment(env);
  if (scope === "production") return env[key];
  const prefix = scope.toUpperCase() + "_";
  if (env[prefix + "INTEGRATION_WRITES_ENABLED"] !== "1") return undefined;
  return env[prefix + key];
}

function isolated(value: string, legacyKey: string, env: Environment) {
  return integrationEnvironment(env) === "production" || value !== env[legacyKey];
}

export function getRedisConfig(env: Environment = process.env) {
  const url = scopedValue("UPSTASH_REDIS_REST_URL", env);
  const token = scopedValue("UPSTASH_REDIS_REST_TOKEN", env);
  if (!url?.startsWith("https://") || !token ||
      !isolated(url, "UPSTASH_REDIS_REST_URL", env) ||
      !isolated(token, "UPSTASH_REDIS_REST_TOKEN", env)) return null;
  return { url, token };
}

export function getContactConfig(env: Environment = process.env) {
  const key = scopedValue("RESEND_API_KEY", env);
  const from = scopedValue("CONTACT_FROM", env);
  const to = scopedValue("CONTACT_TO", env);
  if (!key || !from || !to || !isolated(key, "RESEND_API_KEY", env) || !getRedisConfig(env)) return null;
  return { key, from, to };
}

export function getNewsletterConfig(env: Environment = process.env) {
  const key = scopedValue("KIT_API_KEY", env);
  const id = scopedValue("KIT_FORM_ID", env);
  if (scopedValue("NEWSLETTER_ENABLED", env) !== "1" || !key || !id ||
      !/^[1-9]\d*$/.test(id) || !isolated(key, "KIT_API_KEY", env) ||
      !isolated(id, "KIT_FORM_ID", env) || !getRedisConfig(env)) return null;
  return { key, id };
}
