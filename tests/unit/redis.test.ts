import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { checkRateLimit, redisNamespace } from "@/lib/redis";

const mocks=vi.hoisted(()=>({limit:vi.fn(),sliding:vi.fn(),config:vi.fn()}));
vi.mock("@upstash/redis",()=>({Redis:class {}}));
vi.mock("@upstash/ratelimit",()=>({Ratelimit:class {
  static slidingWindow= mocks.sliding;
  limit=mocks.limit;
  constructor(config:unknown){mocks.config(config);}
}}));
beforeEach(()=>{
  vi.stubEnv("PREVIEW_INTEGRATION_WRITES_ENABLED","1");
  vi.stubEnv("PREVIEW_UPSTASH_REDIS_REST_URL","https://redis.invalid");
  vi.stubEnv("PREVIEW_UPSTASH_REDIS_REST_TOKEN","test");
  vi.stubEnv("VERCEL_ENV","preview");
  mocks.limit.mockReset().mockResolvedValue({success:true,limit:5});
});
afterEach(()=>{vi.unstubAllEnvs();});
it("uses isolated environment prefixes, separate windows and hashed identifiers",async()=>{
  expect(redisNamespace()).toBe("technovadaily:preview");
  expect(await checkRateLimit("newsletter","192.0.2.1","reader@example.invalid")).toBe(true);
  expect(mocks.sliding).toHaveBeenCalledWith(5,"10 m");
  expect(mocks.sliding).toHaveBeenCalledWith(2,"10 m");
  expect(mocks.config).toHaveBeenCalledWith(expect.objectContaining({prefix:"technovadaily:preview:newsletter:email:v1",analytics:false,timeout:5000}));
  for(const [identifier] of mocks.limit.mock.calls) expect(identifier).toMatch(/^[a-f0-9]{64}$/);
  vi.stubEnv("VERCEL_ENV","production");
  expect(redisNamespace()).toBe("technovadaily:production");
});
it("denies on either limit",async()=>{
  mocks.limit.mockResolvedValueOnce({success:true,limit:5}).mockResolvedValueOnce({success:false,limit:2});
  expect(await checkRateLimit("newsletter","192.0.2.1","reader@example.invalid")).toBe(false);
});
it("rejects SDK fail-open timeout and network failure",async()=>{
  mocks.limit.mockResolvedValueOnce({success:true,limit:0,reason:"timeout"});
  await expect(checkRateLimit("newsletter","192.0.2.1","reader@example.invalid")).rejects.toThrow("unavailable");
  mocks.limit.mockRejectedValueOnce(new Error("network"));
  await expect(checkRateLimit("newsletter","192.0.2.1","reader@example.invalid")).rejects.toThrow("network");
});

it("rejects a preview with only inherited production credentials",async()=>{
  vi.stubEnv("PREVIEW_INTEGRATION_WRITES_ENABLED","0");
  vi.stubEnv("UPSTASH_REDIS_REST_URL","https://prod.redis.invalid");
  vi.stubEnv("UPSTASH_REDIS_REST_TOKEN","production-token");
  await expect(checkRateLimit("contact","192.0.2.1","reader@example.invalid")).rejects.toThrow("not configured");
  expect(mocks.limit).not.toHaveBeenCalled();
});
