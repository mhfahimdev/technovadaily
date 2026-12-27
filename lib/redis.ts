import { createHmac } from "node:crypto";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

let client: Redis | undefined;
const limiters = new Map<string, Ratelimit>();

export function redisNamespace() {
  const env = process.env.VERCEL_ENV === "production" ? "production" :
    process.env.VERCEL_ENV === "preview" ? "preview" :
    process.env.NODE_ENV === "production" ? "production" : "development";
  return "technovadaily:" + env;
}

export function getRedis(): Redis {
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;
  if (!url?.startsWith("https://") || !token) throw new Error("Redis is not configured");
  return client ??= new Redis({
    url, token, signal: () => AbortSignal.timeout(5000), retry: false, enableTelemetry: false,
  });
}

function getLimiter(kind: string, maximum: number) {
  const prefix = redisNamespace() + ":" + kind + ":v1";
  let limiter = limiters.get(prefix);
  if (!limiter) {
    limiter = new Ratelimit({
      redis: getRedis(), limiter: Ratelimit.slidingWindow(maximum, "10 m"),
      prefix, timeout: 5000, analytics: false, ephemeralCache: false,
    });
    limiters.set(prefix, limiter);
  }
  return limiter;
}

export async function checkRateLimit(kind: "newsletter" | "contact", ip: string, email: string) {
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!token) throw new Error("Redis is not configured");
  const hash = (value: string) => createHmac("sha256", token).update(value).digest("hex");
  const results = await Promise.all([
    getLimiter(kind + ":ip", 5).limit(hash(ip)),
    getLimiter(kind + ":email", kind === "newsletter" ? 2 : 3).limit(hash(email.toLowerCase())),
  ]);
  // Upstash's timeout fallback allows by default. Do not send mail on timeout.
  if (results.some(result => result.reason === "timeout" || !Number.isFinite(result.limit) || result.limit <= 0)) {
    throw new Error("Redis rate limit unavailable");
  }
  return results.every(result => result.success);
}
