import Link from "next/link";
import JoinFree from "./JoinFree";
import NewsletterForm from "./NewsletterForm";
import { newsletterEnabled } from "@/lib/newsletter";
export default function Newsletter() {
  return (
    <section className="grid items-center gap-8 rounded-[22px] bg-[#111827] px-6 py-10 text-white md:grid-cols-2 md:px-12 dark:border dark:border-slate-700">
      <div>
        <h2 className="text-3xl font-black tracking-tight">Tomorrow’s technology, in your inbox.</h2>
        <p className="mt-3 text-white/80">Clear, practical coverage of artificial intelligence, technology, gadgets and AI tools.</p>
      </div>
      <div>
        {newsletterEnabled() && <NewsletterForm />}
        <JoinFree className="inline-block rounded-xl bg-[#2563eb] px-7 py-3.5 font-bold text-white hover:bg-[#1d4ed8]" />
        <p className="mt-4 text-sm">Free to join. Unsubscribe anytime. <Link className="underline" href="/privacy">Privacy policy</Link></p>
      </div>
    </section>
  );
}
