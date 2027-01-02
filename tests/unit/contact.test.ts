import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { submit } from "@/app/contact/actions";
import { checkRateLimit } from "@/lib/redis";

const mocks=vi.hoisted(()=>({set:vi.fn(),del:vi.fn()}));
vi.mock("next/headers", () => ({ headers: async () => new Headers({"x-vercel-forwarded-for":"192.0.2.1"}) }));
vi.mock("@/lib/redis", () => ({checkRateLimit:vi.fn(), getRedis:()=>mocks,redisNamespace:()=>"test"}));
beforeEach(()=>{
  vi.stubEnv("VERCEL_ENV", "production");
  vi.mocked(checkRateLimit).mockReset().mockResolvedValue(true);
  mocks.set.mockReset().mockResolvedValue("OK");
  mocks.del.mockReset().mockResolvedValue(1);
  for (const key of ["RESEND_API_KEY","CONTACT_TO","CONTACT_FROM","UPSTASH_REDIS_REST_TOKEN"]) vi.stubEnv(key, "test");
  vi.stubEnv("UPSTASH_REDIS_REST_URL","https://redis.invalid");
});
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
function form(){
  const f=new FormData();
  for (const [k,v] of Object.entries({name:"Test",email:"test@example.invalid",category:"Other",subject:"Check",message:"Test message"})) f.set(k,v);
  return f;
}
it.each([true, false])("requires provider confirmation (%s)", async confirmed => {
  const request=vi.fn().mockResolvedValueOnce(Response.json(confirmed?{id:"test"}:{}));
  vi.stubGlobal("fetch",request);
  expect(await submit("",new FormData())).toMatch(/Check/);
  expect((await submit("",form()))==="accepted").toBe(confirmed);
  expect(checkRateLimit).toHaveBeenCalledWith("contact","192.0.2.1","test@example.invalid");
  expect(mocks.set).toHaveBeenCalledWith(expect.stringMatching(/^test:sent:/),"1",{nx:true,ex:60});
  expect(request).toHaveBeenCalledTimes(1);
  expect(mocks.del).toHaveBeenCalledTimes(confirmed?0:1);
});
it("blocks bots, excessive requests, duplicates and unavailable Redis",async()=>{
  const request=vi.fn(); vi.stubGlobal("fetch",request);
  const f=form(); f.set("company","bot");
  expect(await submit("",f)).toMatch(/Check/); expect(checkRateLimit).not.toHaveBeenCalled();
  f.delete("company");
  vi.mocked(checkRateLimit).mockResolvedValueOnce(false);
  expect(await submit("",f)).toContain("Too many"); expect(mocks.set).not.toHaveBeenCalled();
  mocks.set.mockResolvedValueOnce(null);
  expect(await submit("",f)).toContain("Duplicate");
  vi.mocked(checkRateLimit).mockRejectedValueOnce(new Error("unavailable"));
  expect(await submit("",f)).toContain("could not");
  expect(request).not.toHaveBeenCalled();
});

it("does not send or touch Redis from a preview inheriting production credentials", async () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  vi.stubEnv("PREVIEW_INTEGRATION_WRITES_ENABLED", "0");
  const request = vi.fn(); vi.stubGlobal("fetch", request);
  expect(await submit("", form())).toContain("could not");
  expect(checkRateLimit).not.toHaveBeenCalled();
  expect(mocks.set).not.toHaveBeenCalled();
  expect(request).not.toHaveBeenCalled();
});

it("uses only explicitly scoped preview sender, inbox and key", async () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  for (const [key,value] of Object.entries({
    PREVIEW_INTEGRATION_WRITES_ENABLED: "1", PREVIEW_UPSTASH_REDIS_REST_URL: "https://preview.redis.invalid",
    PREVIEW_UPSTASH_REDIS_REST_TOKEN: "preview-token", PREVIEW_RESEND_API_KEY: "preview-key",
    PREVIEW_CONTACT_FROM: "Preview <preview@example.invalid>", PREVIEW_CONTACT_TO: "inbox@example.invalid",
  })) vi.stubEnv(key,value);
  const request = vi.fn().mockResolvedValueOnce(Response.json({id:"test"})); vi.stubGlobal("fetch", request);
  expect(await submit("", form())).toBe("accepted");
  expect(request.mock.calls[0][1].headers.Authorization).toBe("Bearer preview-key");
  expect(JSON.parse(request.mock.calls[0][1].body)).toMatchObject({from:"Preview <preview@example.invalid>",to:"inbox@example.invalid"});
});
