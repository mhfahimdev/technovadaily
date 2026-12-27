"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/articles";
import ThemeToggle from "@/components/ThemeToggle";
import JoinFree from "@/components/JoinFree";
import SearchOverlay from "@/components/SearchOverlay";

function CategoryLink({ slug, title, pathname, className, onClick }: {
  slug: string;
  title: string;
  pathname: string | null;
  className: string;
  onClick?: () => void;
}) {
  const href = `/category/${slug}`;
  return (
    <Link href={href} onClick={onClick} aria-current={pathname === href ? "page" : undefined} className={className}>
      {title}
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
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
      <div className="bg-[#111827] px-4 py-1.5 text-center text-xs font-semibold tracking-wide text-white">
        <strong className="text-[#93c5fd]">Latest articles.</strong> Clear, practical AI and technology coverage, updated daily.
      </div>
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex min-h-14 max-w-[1240px] items-center gap-1.5 px-3 sm:gap-3 sm:px-5 xl:grid xl:grid-cols-[1fr_auto_1fr]">
          <Link href="/" aria-label="TechNovaDaily home" className="shrink-0 justify-self-start text-base font-black tracking-tight text-slate-900 sm:text-2xl xl:text-[22px] dark:text-white">
            <span aria-hidden="true" className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-[11px] bg-[#2563eb] align-middle text-xs font-black tracking-tight text-white sm:h-10 sm:w-10 sm:text-sm">TN</span>
            Tech<span className="text-[#2563eb] dark:text-[#93c5fd]">Nova</span>Daily
          </Link>
          <nav aria-label="Sections" className="hidden items-center justify-center gap-x-3.5 text-sm font-medium whitespace-nowrap text-slate-700 xl:flex dark:text-slate-200">
            {categories.map((category) => (
              <CategoryLink key={category.slug} {...category} pathname={pathname} className="hover:text-blue-600 aria-[current=page]:font-bold aria-[current=page]:text-blue-600 dark:hover:text-blue-300 dark:aria-[current=page]:text-blue-300" />
            ))}
          </nav>
          <div className="ml-auto flex shrink-0 items-center justify-self-end gap-1.5 sm:gap-2 xl:ml-0">
            <button type="button" onClick={() => { setOpen(false); setSearchOpen(true); }} aria-haspopup="dialog" aria-label="Search articles" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-blue-300">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>
            </button>
            <ThemeToggle />
            <JoinFree label="Subscribe" className="hidden rounded-[11px] bg-[#2563eb] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1d4ed8] md:block" />
            <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} className="flex h-9 w-9 items-center justify-center rounded-[11px] border border-slate-200 text-slate-800 hover:bg-slate-100 xl:hidden dark:text-white dark:hover:bg-slate-800">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" aria-label="Sections" className="border-t border-slate-200 px-4 py-3 xl:hidden dark:border-slate-800">
            <ul className="grid grid-cols-2 gap-1">
              {categories.map((category) => (
                <li key={category.slug}>
                  <CategoryLink {...category} pathname={pathname} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100 hover:text-blue-600 aria-[current=page]:bg-blue-50 aria-[current=page]:font-bold aria-[current=page]:text-blue-700 dark:text-slate-100 dark:hover:bg-slate-800 dark:hover:text-blue-300 dark:aria-[current=page]:bg-slate-800 dark:aria-[current=page]:text-blue-300" />
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
