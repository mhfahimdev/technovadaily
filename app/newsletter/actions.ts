"use server";

import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { newsletterEmail, newsletterEnabled } from "@/lib/newsletter";

export async function subscribe(_previous: string, form: FormData): Promise<string> {
  const email = newsletterEmail(form.get("email"));
  if (!email || form.get("consent") !== "yes" || form.get("company")) return "Enter a valid email and agree to receive the newsletter.";
  const unavailable = "Signup could not be confirmed. Try again later or use the hosted signup link.";
  if (!newsletterEnabled()) return unavailable;
  const { KIT_API_KEY: key, KIT_FORM_ID: id, UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;
  const ip = (await headers()).get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (!ip && process.env.NODE_ENV === "production") return unavailable;
  const hash = (value: string) => createHmac("sha256", token!).update(value).digest("hex");
  const ipKey = "newsletter:ip:" + hash(ip || "local");
  const emailKey = "newsletter:email:" + hash(email);
  try {
    const rate = await fetch(url!.replace(/\/$/, "") + "/multi-exec", {
      method: "POST", signal: AbortSignal.timeout(5000),
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify([["INCR", ipKey], ["EXPIRE", ipKey, 600, "NX"], ["INCR", emailKey], ["EXPIRE", emailKey, 600, "NX"]]),
      cache: "no-store", redirect: "error",
    });
    if (!rate.ok) return unavailable;
    const limits = await rate.json();
    if (!Array.isArray(limits) || limits.length !== 4 || limits.some(r => r?.error) ||
      !Number.isInteger(limits[0]?.result) || !Number.isInteger(limits[2]?.result)) return unavailable;
    if (limits[0].result > 5 || limits[2].result > 2) return "Too many attempts. Please try again in ten minutes.";

    const post = (path: string, body: object) => fetch("https://api.kit.com/v4/" + path, {
      method: "POST", signal: AbortSignal.timeout(10000), cache: "no-store", redirect: "error",
      headers: { "X-Kit-Api-Key": key!, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    // Do not create confirmed subscribers or explicitly reactivate existing unsubscribed contacts.
    const created = await post("subscribers", { email_address: email, state: "inactive" });
    if (!created.ok) return unavailable;
    const subscriber = (await created.json())?.subscriber;
    if (!subscriber?.id || typeof subscriber.state !== "string") return unavailable;
    if (!["active", "inactive"].includes(subscriber.state)) return "accepted";
    const joined = await post("forms/" + id + "/subscribers", { email_address: email });
    if (!joined.ok || !(await joined.json())?.subscriber?.id) return unavailable;
    return "accepted";
  } catch {
    return unavailable;
  }
}
