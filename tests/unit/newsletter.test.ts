import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { subscribe } from "@/app/newsletter/actions";
import { newsletterEmail } from "@/lib/newsletter";
import { checkRateLimit } from "@/lib/redis";

vi.mock("next/headers", () => ({ headers: async () => new Headers({"x-vercel-forwarded-for":"192.0.2.1"}) }));
vi.mock("@/lib/redis", () => ({ checkRateLimit: vi.fn() }));
beforeEach(() => {
  vi.mocked(checkRateLimit).mockReset().mockResolvedValue(true);
  for (const [key,value] of Object.entries({NEWSLETTER_ENABLED:"1",KIT_API_KEY:"test",KIT_FORM_ID:"123",UPSTASH_REDIS_REST_URL:"https://redis.invalid",UPSTASH_REDIS_REST_TOKEN:"test"})) vi.stubEnv(key,value);
});
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
const form = () => { const f = new FormData(); f.set("email"," Test@example.invalid "); f.set("consent","yes"); return f; };

it("normalizes and validates email", () => {
  expect(newsletterEmail(" Test@example.invalid ")).toBe("test@example.invalid");
  expect(newsletterEmail("bad")).toBeNull();
});
it("requires consent and blocks bots without network requests", async () => {
  const request=vi.fn(); vi.stubGlobal("fetch",request);
  const f=form(); f.delete("consent"); expect(await subscribe("",f)).toContain("agree");
  f.set("consent","yes"); f.set("company","bot"); expect(await subscribe("",f)).toContain("agree");
  expect(checkRateLimit).not.toHaveBeenCalled();
  expect(request).not.toHaveBeenCalled();
});
it("fails closed if disabled, rate limited, or Redis unavailable", async () => {
  const request=vi.fn(); vi.stubGlobal("fetch",request);
  vi.stubEnv("NEWSLETTER_ENABLED","0"); expect(await subscribe("",form())).toContain("could not");
  expect(checkRateLimit).not.toHaveBeenCalled();
  vi.stubEnv("NEWSLETTER_ENABLED","1");
  vi.mocked(checkRateLimit).mockResolvedValueOnce(false);
  expect(await subscribe("",form())).toContain("Too many");
  vi.mocked(checkRateLimit).mockRejectedValueOnce(new Error("Redis unavailable"));
  expect(await subscribe("",form())).toContain("could not");
  expect(request).not.toHaveBeenCalled();
});
it("creates inactive subscriber then adds to the configured form", async () => {
  const request=vi.fn().mockResolvedValueOnce(Response.json({subscriber:{id:1,state:"inactive"}}))
    .mockResolvedValueOnce(Response.json({subscriber:{id:1}}));
  vi.stubGlobal("fetch",request);
  expect(await subscribe("",form())).toBe("accepted");
  expect(checkRateLimit).toHaveBeenCalledWith("newsletter","192.0.2.1","test@example.invalid");
  expect(request.mock.calls[0][0]).toBe("https://api.kit.com/v4/subscribers");
  expect(JSON.parse(request.mock.calls[0][1].body)).toEqual({email_address:"test@example.invalid",state:"inactive"});
  expect(request.mock.calls[1][0]).toBe("https://api.kit.com/v4/forms/123/subscribers");
});
it("does not reactivate cancelled subscribers", async () => {
  const request=vi.fn().mockResolvedValueOnce(Response.json({subscriber:{id:1,state:"cancelled"}}));
  vi.stubGlobal("fetch",request); expect(await subscribe("",form())).toBe("accepted");
  expect(request).toHaveBeenCalledTimes(1);
});
it("does not report success if form enrollment fails", async () => {
  const request=vi.fn().mockResolvedValueOnce(Response.json({subscriber:{id:1,state:"inactive"}}))
    .mockResolvedValueOnce(new Response(null,{status:422}));
  vi.stubGlobal("fetch",request); expect(await subscribe("",form())).toContain("could not");
});
