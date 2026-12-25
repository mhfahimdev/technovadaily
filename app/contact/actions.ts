"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { validate } from "@/lib/contact";

export async function submit(_previous: string, form: FormData) {
  const input = validate(form);
  if (!input || form.get("company")) return "Check all fields, including a valid email and at least 10 message characters.";
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token, RESEND_API_KEY: key, CONTACT_FROM: from, CONTACT_TO: to } = process.env;
  const unavailable = "Delivery could not be confirmed. Please try again later.";
  if (!url?.startsWith("https://") || !token || !key || !from || !to) return unavailable;
  const hash = (value: string) => createHash("sha256").update(value).digest("hex");
  const ip = (await headers()).get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (!ip && process.env.NODE_ENV === "production") return unavailable;
  const id = hash(JSON.stringify(input));
  try {
    const rate = await fetch(url + "/multi-exec", {
      method: "POST", signal: AbortSignal.timeout(5000),
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["INCR", "contact:" + hash(ip || "local")], ["EXPIRE", "contact:" + hash(ip || "local"), 600, "NX"],
        ["INCR", "contact-email:" + hash(input.email.toLowerCase())], ["EXPIRE", "contact-email:" + hash(input.email.toLowerCase()), 600, "NX"],
        ["SET", "sent:" + id, "1", "NX", "EX", 60],
      ]),
    });
    if (!rate.ok) return unavailable;
    const results = await rate.json();
    if (!Number.isInteger(results[0]?.result) || results.some((r: {error?: string}) => r.error)) return unavailable;
    if (results[0].result > 5) return "Too many requests. Please wait ten minutes.";
    if (results[2]?.result > 3) return "Too many requests. Please wait ten minutes.";
    if (results[4]?.result !== "OK") return "Duplicate request. Please wait a minute.";
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", signal: AbortSignal.timeout(10000),
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json", "Idempotency-Key": id },
      body: JSON.stringify({ from, to, reply_to: input.email, subject: input.subject,
        text: [input.category, input.name, input.email, input.message].join("\n\n") }),
    });
    if (response.ok && (await response.json()).id) return "accepted";
    await fetch(url + "/del/sent:" + id, { method: "POST", signal: AbortSignal.timeout(5000), headers: { Authorization: "Bearer " + token } }).catch(() => undefined);
    console.error("contact delivery failed", response.status);
    return unavailable;
  } catch (error) {
    console.error("contact delivery error", error instanceof Error ? error.name : "unknown");
    return unavailable;
  }
}
