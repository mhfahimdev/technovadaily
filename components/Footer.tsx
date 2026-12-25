import Link from "next/link";
import { categories } from "@/lib/articles";
import JoinFree from "./JoinFree";

export default function Footer() {
  return (
    <footer className="mt-16 border-t-[3px] border-[#111827] bg-white dark:border-white dark:bg-slate-950">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 sm:px-5 py-10 md:grid-cols-3">
        <div>
          <p className="text-xl font-black text-slate-900 dark:text-white">
            <span aria-hidden="true" className="mr-2 inline-flex h-10 w-10 items-center justify-center rounded-[11px] bg-[#2563eb] align-middle text-white">N</span>Tech<span className="text-[#2563eb] dark:text-[#93c5fd]">Nova</span>Daily
          </p>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Explore Technology. Discover Tomorrow.
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            A global English-language technology and AI publication.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-2 text-sm">
          <Link href="/ai-tools" className="font-bold text-blue-600 dark:text-blue-300">Tools directory</Link>
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="hover:text-blue-600 dark:hover:text-blue-300">
              {category.title}
            </Link>
          ))}
        </nav>
        <div className="space-y-2 text-sm">
          <Link href="/about" className="block hover:text-blue-600 dark:hover:text-blue-300">About</Link>
          <Link href="/contact" className="block hover:text-blue-600 dark:hover:text-blue-300">Contact</Link>
          <Link href="/privacy" className="block hover:text-blue-600 dark:hover:text-blue-300">Privacy Policy</Link>
          <Link href="/terms" className="block hover:text-blue-600 dark:hover:text-blue-300">Terms</Link>
          <Link href="/affiliate-disclosure" className="block hover:text-blue-600 dark:hover:text-blue-300">Affiliate Disclosure</Link>
          <Link href="/editorial-policy" className="block hover:text-blue-600 dark:hover:text-blue-300">Editorial Policy</Link>
          <Link href="/author/technovadaily-editorial-team" className="block hover:text-blue-600 dark:hover:text-blue-300">Authors</Link>
          <JoinFree className="block font-semibold text-blue-600 dark:text-blue-300" />
        </div>
      </div>
    </footer>
  );
}
