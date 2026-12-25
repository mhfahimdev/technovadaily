import Link from "next/link";
import { categories } from "@/lib/articles";
import JoinFree from "./JoinFree";

const links = [
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Privacy Policy", "/privacy"],
  ["Terms", "/terms"],
  ["Affiliate Disclosure", "/affiliate-disclosure"],
  ["Editorial Policy", "/editorial-policy"],
  ["Authors", "/author/technovadaily-editorial-team"],
] as const;

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-slate-200 bg-white sm:mt-12 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-[1240px] gap-6 px-4 py-6 sm:px-5 sm:py-8 md:grid-cols-3">
        <div>
          <p className="text-lg font-black text-slate-900 dark:text-white">
            <span aria-hidden="true" className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563eb] align-middle text-sm text-white">N</span>Tech<span className="text-[#2563eb] dark:text-[#93c5fd]">Nova</span>Daily
          </p>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Explore Technology. Discover Tomorrow.
          </p>
          <p className="mt-1 text-[13px] text-slate-500 dark:text-slate-400">
            A global English-language technology and AI publication.
          </p>
        </div>
        <nav aria-label="Sections" className="grid grid-cols-2 content-start gap-x-4 gap-y-1.5 text-sm">
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="py-0.5 hover:text-blue-600 dark:hover:text-blue-300">
              {category.title}
            </Link>
          ))}
          <Link href="/ai-tools" className="py-0.5 font-bold text-blue-600 dark:text-blue-300">Tools directory</Link>
        </nav>
        <nav aria-label="About TechNovaDaily" className="grid grid-cols-2 content-start gap-x-4 gap-y-1.5 text-sm md:grid-cols-1">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="py-0.5 hover:text-blue-600 dark:hover:text-blue-300">{label}</Link>
          ))}
          <JoinFree className="py-0.5 font-semibold text-blue-600 dark:text-blue-300" />
        </nav>
      </div>
    </footer>
  );
}
