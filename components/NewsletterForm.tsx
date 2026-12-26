"use client";

import { useActionState, useId } from "react";
import { subscribe } from "@/app/newsletter/actions";

export default function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, "");
  const emailId = useId();
  return (
    <form action={action} className="space-y-3">
      <label htmlFor={emailId} className="block text-sm font-semibold">Email address</label>
      <input id={emailId} name="email" type="email" autoComplete="email" required maxLength={254}
        placeholder="you@example.com" className="w-full rounded-xl bg-white px-4 py-3 text-slate-900" />
      <div hidden aria-hidden="true"><input name="company" tabIndex={-1} autoComplete="off" /></div>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="consent" value="yes" required className="mt-1" />
        <span>I agree to receive TechNovaDaily newsletter emails.</span>
      </label>
      <button type="submit" disabled={pending} className="rounded-xl bg-[#2563eb] px-7 py-3.5 font-bold text-white hover:bg-[#1d4ed8] disabled:opacity-60">
        {pending ? "Submitting…" : "Subscribe for free"}
      </button>
      <p role="status" className="text-sm">{state === "accepted" ? "If confirmation is needed, check your inbox. Already subscribed? No further action is needed." : state}</p>
    </form>
  );
}
