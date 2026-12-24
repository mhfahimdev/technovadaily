import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/articles";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-xl font-black text-slate-900 dark:text-white">
            <Image className="mr-2 inline-block" src="/favicon.svg" width={32} height={32} alt="" />TechNova<span className="text-blue-600 dark:text-blue-400">Daily</span>
          </p>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Explore Technology. Discover Tomorrow.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            A global English-language technology and AI publication.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-2 text-sm">
          <Link href="/ai-tools" className="font-bold text-blue-600">Tools directory</Link>
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} className="hover:text-blue-600">
              {category.title}
            </Link>
          ))}
        </nav>
        <div className="space-y-2 text-sm">
          <Link href="/about" className="block hover:text-blue-600">About</Link>
          <Link href="/contact" className="block hover:text-blue-600">Contact</Link>
          <Link href="/privacy" className="block hover:text-blue-600">Privacy Policy</Link>
          <Link href="/terms" className="block hover:text-blue-600">Terms</Link>
          <Link href="/affiliate-disclosure" className="block hover:text-blue-600">Affiliate Disclosure</Link>
          <Link href="/editorial-policy" className="block hover:text-blue-600">Editorial Policy</Link>
          <Link href="/author/technovadaily-editorial-team" className="block hover:text-blue-600">Authors</Link>
          <a
            href="https://technovadaily.kit.com/signup"
            target="_blank"
            rel="noreferrer"
            className="block font-semibold text-blue-600"
          >
            Newsletter signup
          </a>
        </div>
      </div>
    </footer>
  );
}
