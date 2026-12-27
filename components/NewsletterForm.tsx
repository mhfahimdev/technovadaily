"use client";

import { useActionState, useId } from "react";
import { subscribe } from "@/app/newsletter/actions";

export default function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, "");
  const emailId = useId();
  const accepted = state === "accepted";
  return (
    <form action={action} aria-busy={pending}>
      <div className="space-y-3">
        <div className="space-y-1.5">
          <label htmlFor={emailId} className="block text-sm font-semibold">Email address</label>
          <input id={emailId} name="email" type="email" autoComplete="email" required maxLength={254}
            placeholder="you@example.com" className="min-h-11 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-500" />
        </div>
        <div hidden aria-hidden="true"><input name="company" tabIndex={-1} autoComplete="off" /></div>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 py-1.5 text-sm leading-relaxed text-slate-200">
          <input type="checkbox" name="consent" value="yes" required className="mt-0.5 h-5 w-5 shrink-0 accent-blue-500" />
          <span>I agree to receive TechNovaDaily newsletter emails.</span>
        </label>
        <button type="submit" disabled={pending} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-4 py-3 text-sm font-bold text-white hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-60 sm:text-base">
          {pending ? "Submitting…" : "Subscribe for free"}
          {!pending && <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>}
        </button>
      </div>
      <p role="status" aria-live="polite" aria-atomic="true" className={state ? `mt-3 rounded-lg border px-3 py-2 text-sm leading-relaxed ${accepted ? "border-emerald-800 bg-emerald-950 text-emerald-200" : "border-amber-800 bg-amber-950 text-amber-100"}` : "text-sm"}>
        {accepted ? "If confirmation is needed, check your inbox. Already subscribed? No further action is needed." : state}
      </p>
    </form>
  );
}
