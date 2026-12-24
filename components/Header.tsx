import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/articles";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  return (
    <header className="md:sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-4">
        <Link href="/" className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
          <Image className="mr-2 inline-block" src="/favicon.svg" width={32} height={32} alt="" />TechNova<span className="text-blue-600 dark:text-blue-400">Daily</span>
        </Link>
        <nav className="order-3 flex w-full flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-slate-700 md:order-2 md:w-auto md:flex-1 dark:text-slate-200">
          <Link prefetch={false} href="/ai-tools" className="font-bold text-blue-600">Tools directory</Link>
          {categories.map((category) => (
            <Link prefetch={false} key={category.slug} href={`/category/${category.slug}`} className="hover:text-blue-600">
              {category.title}
            </Link>
          ))}
        </nav>
        <div className="order-2 ml-auto flex items-center gap-3 md:order-3 md:ml-0">
          <ThemeToggle />
          <Link href="/search" className="text-sm font-semibold hover:text-blue-600">
            Search
          </Link>
          <a
            href="https://technovadaily.kit.com/signup"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
          >
            Subscribe
          </a>
        </div>
      </div>
    </header>
  );
}
