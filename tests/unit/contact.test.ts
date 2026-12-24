import { afterEach, expect, it, vi } from "vitest";
import { submit } from "@/app/contact/actions";

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

it.each([true, false])("requires provider confirmation (%s)", async confirmed => {
  for (const key of ["RESEND_API_KEY","CONTACT_TO","CONTACT_FROM","UPSTASH_REDIS_REST_TOKEN"]) vi.stubEnv(key, "test");
  vi.stubEnv("UPSTASH_REDIS_REST_URL","https://redis.invalid");
  const request = vi.fn().mockResolvedValueOnce(Response.json([{result:1},{result:1},{result:"OK"}]))
    .mockResolvedValueOnce(Response.json(confirmed ? {id:"test"} : {}));
  vi.stubGlobal("fetch",request);
  const form = new FormData();
  expect(await submit("",form)).toMatch(/Check/);
  for (const [k,v] of Object.entries({name:"Test", email:"test@example.invalid", category:"Other", subject:"Check", message:"Test message"})) form.set(k,v);
  expect((await submit("",form)) === "accepted").toBe(confirmed);
  expect(request).toHaveBeenCalledTimes(2);
});
