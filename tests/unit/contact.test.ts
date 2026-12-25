import { afterEach, expect, it, vi } from "vitest";
import { submit } from "@/app/contact/actions";

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

it.each([true, false])("requires provider confirmation (%s)", async confirmed => {
  for (const key of ["RESEND_API_KEY","CONTACT_TO","CONTACT_FROM","UPSTASH_REDIS_REST_TOKEN"]) vi.stubEnv(key, "test");
  vi.stubEnv("UPSTASH_REDIS_REST_URL","https://redis.invalid");
  const request = vi.fn().mockResolvedValueOnce(Response.json([{result:1},{result:1},{result:1},{result:1},{result:"OK"}]))
    .mockResolvedValueOnce(Response.json(confirmed ? {id:"test"} : {}));
  vi.stubGlobal("fetch",request);
  const form = new FormData();
  expect(await submit("",form)).toMatch(/Check/);
  for (const [k,v] of Object.entries({name:"Test", email:"test@example.invalid", category:"Other", subject:"Check", message:"Test message"})) form.set(k,v);
  expect((await submit("",form)) === "accepted").toBe(confirmed);
  expect(request).toHaveBeenCalledTimes(confirmed ? 2 : 3);
});

it.each([[6,"OK","Too many"],[1,null,"Duplicate"]])("blocks excessive and duplicate submissions %s",async(count,lock,message)=>{
  for(const key of ["RESEND_API_KEY","CONTACT_TO","CONTACT_FROM","UPSTASH_REDIS_REST_TOKEN"]) vi.stubEnv(key,"test");
  vi.stubEnv("UPSTASH_REDIS_REST_URL","https://redis.invalid");
  const request=vi.fn().mockResolvedValueOnce(Response.json([{result:count},{result:1},{result:1},{result:1},{result:lock}]));
  vi.stubGlobal("fetch",request);
  const form=new FormData();
  for(const [key,value] of Object.entries({name:"Test",email:"a@example.invalid",category:"Other",subject:"Test",message:"Test message",company:"bot"})) form.set(key,value);
  expect(await submit("",form)).toMatch(/Check/);
  expect(request).not.toHaveBeenCalled();
  form.delete("company");
  expect(await submit("",form)).toContain(message);
  expect(request).toHaveBeenCalledTimes(1);
});
