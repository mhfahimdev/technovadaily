"use client";

import { useState, type FormEvent } from "react";
const endpoint = "https://app.kit.com/forms/10365556/subscriptions";

export default function Newsletter() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    setState("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(12000),
        credentials: "omit",
      });
      const data = await response.json();
      if (!response.ok || data.status !== "success") throw Error();
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }
  return (
    <section className="rounded-3xl bg-blue-700 px-6 py-10 text-center text-white">
      <h2 className="text-3xl font-black">TechNovaDaily in your inbox</h2>
      <p className="mt-3">Get our technology news and practical guides by email.</p>
      {state !== "sent" && (
        <form action={endpoint} method="post" onSubmit={subscribe} className="mx-auto mt-5 max-w-lg">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              name="email_address"
              autoComplete="email"
              required
              maxLength={254}
              aria-label="Email address"
              placeholder="Your email address"
              className="min-w-0 flex-1 rounded-full bg-white px-5 py-3 text-slate-900"
            />
            <button
              disabled={state === "sending"}
              className="rounded-full bg-white px-6 py-3 font-bold text-blue-700"
            >
              {state === "sending" ? "Sending…" : "Join free"}
            </button>
          </div>
          <label className="mt-4 flex items-start gap-2 text-left text-sm">
            <input type="checkbox" required className="mt-1" />I agree to receive TechNovaDaily emails through
            Kit. I can unsubscribe at any time.
          </label>
        </form>
      )}
      <div role="status" className="mt-3">
        {state === "sent" && "Thanks! Check your inbox for the next step."}
        {state === "error" && (
          <p>
            We couldn’t confirm your signup. Check your inbox or{" "}
            <a href="https://technovadaily.kit.com/signup" className="underline">
              use the Kit signup page
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
