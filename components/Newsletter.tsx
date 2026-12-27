import Link from "next/link";
import JoinFree from "./JoinFree";
import NewsletterForm from "./NewsletterForm";
import { newsletterEnabled } from "@/lib/newsletter";

export default function Newsletter() {
  const enabled = newsletterEnabled();
  return (
    <section aria-label="TechNovaDaily newsletter" className="grid items-center gap-5 rounded-[22px] border border-slate-700 bg-[#111827] px-5 py-6 text-white sm:gap-6 sm:px-8 sm:py-8 lg:grid-cols-2 lg:gap-10 lg:px-12">
      <div className="min-w-0">
        <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-blue-300">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
          TECHNOVADAILY WEEKLY
        </div>
        <h2 className="text-2xl font-black leading-tight tracking-tight sm:text-3xl">The future. Delivered weekly.</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">Stay ahead with the latest AI news, technology trends, gadget reviews and useful AI tools.</p>
      </div>
      <div className="min-w-0">
        {enabled ? <NewsletterForm /> : (
          <JoinFree className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#2563eb] px-5 py-3 font-bold text-white hover:bg-[#1d4ed8]" />
        )}
        <p className="mt-3 text-center text-xs leading-relaxed text-slate-300">Free to join · Unsubscribe anytime</p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-slate-700 pt-2 text-xs text-slate-300">
          <Link className="inline-flex min-h-8 items-center underline underline-offset-4 hover:text-white" href="/privacy">Privacy policy</Link>
          {enabled && <JoinFree label="Alternative signup" className="inline-flex min-h-8 items-center underline underline-offset-4 hover:text-white" />}
        </div>
      </div>
    </section>
  );
}
