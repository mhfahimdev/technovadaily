"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/articles";
import ThemeToggle from "@/components/ThemeToggle";
import JoinFree from "@/components/JoinFree";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="bg-[#111827] px-4 py-1.5 text-center text-xs font-semibold tracking-wide text-white"><strong className="text-[#93c5fd]">Latest articles.</strong> Clear, practical AI and technology coverage, updated daily.</div>
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex min-h-14 max-w-[1240px] items-center gap-1.5 px-3 sm:gap-3 sm:px-5">
        <Link href="/" aria-label="TechNovaDaily home" className="order-2 shrink-0 text-base sm:order-1 sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
          <span aria-hidden="true" className="mr-2 inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-[11px] bg-[#2563eb] align-middle text-base font-black text-white">N</span>Tech<span className="text-[#2563eb] dark:text-[#93c5fd]">Nova</span>Daily
        </Link>
        <nav aria-label="Sections" className="ml-2 hidden flex-1 flex-wrap items-center gap-x-3.5 gap-y-1 text-sm font-medium text-slate-700 xl:flex dark:text-slate-200">
          {categories.map((category) => (
            <Link key={category.slug} href={`/category/${category.slug}`} aria-current={pathname === `/category/${category.slug}` ? "page" : undefined} className="whitespace-nowrap hover:text-blue-600 dark:hover:text-blue-300 aria-[current=page]:font-bold aria-[current=page]:text-blue-600 dark:aria-[current=page]:text-blue-300">
              {category.title}
            </Link>
          ))}
        </nav>
        <div className="order-3 ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link href="/search" aria-label="Search articles" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 hover:text-blue-600 dark:hover:text-blue-300 dark:text-slate-200 dark:hover:bg-slate-800">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>
          </Link>
          <ThemeToggle />
          <JoinFree label="Subscribe" className="hidden rounded-[11px] bg-[#2563eb] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1d4ed8] md:block" />
          <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="order-1 flex h-9 w-9 items-center justify-center rounded-[11px] border border-slate-200 text-slate-800 sm:order-4 hover:bg-slate-100 xl:hidden dark:text-white dark:hover:bg-slate-800">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Sections" className="border-t border-slate-200 px-4 py-3 xl:hidden dark:border-slate-800">
          <ul className="grid grid-cols-2 gap-1">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link onClick={() => setOpen(false)} href={`/category/${category.slug}`} aria-current={pathname === `/category/${category.slug}` ? "page" : undefined} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100 hover:text-blue-600 dark:hover:text-blue-300 aria-[current=page]:bg-blue-50 aria-[current=page]:font-bold aria-[current=page]:text-blue-700 dark:text-slate-100 dark:hover:bg-slate-800 dark:aria-[current=page]:bg-slate-800 dark:aria-[current=page]:text-blue-300">{category.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
    </>
  );
}
