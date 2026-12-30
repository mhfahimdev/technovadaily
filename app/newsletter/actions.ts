"use server";

import { headers } from "next/headers";
import { checkRateLimit } from "@/lib/redis";
import { newsletterEmail } from "@/lib/newsletter";
import { getNewsletterConfig } from "@/lib/integration-config";

export async function subscribe(_previous: string, form: FormData): Promise<string> {
  const email = newsletterEmail(form.get("email"));
  if (!email || form.get("consent") !== "yes" || form.get("company")) return "Enter a valid email and agree to receive the newsletter.";
  const unavailable = "Signup could not be confirmed. Try again later or use the hosted signup link.";
  const config = getNewsletterConfig();
  if (!config) return unavailable;
  const { key, id } = config;
  const ip = (await headers()).get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (!ip && process.env.NODE_ENV === "production") return unavailable;
  try {
    if (!await checkRateLimit("newsletter", ip || "local", email)) return "Too many attempts. Please try again in ten minutes.";

    const post = (path: string, body: object) => fetch("https://api.kit.com/v4/" + path, {
      method: "POST", signal: AbortSignal.timeout(10000), cache: "no-store", redirect: "error",
      headers: { "X-Kit-Api-Key": key, "Content-Type": "application/json" },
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
