"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { searchArticles, type SearchArticle } from "@/lib/articles";

const tryTerms = ["AI", "backup", "laptop"];

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [articles, setArticles] = useState<SearchArticle[] | null>(null);
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pushedRef = useRef(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    if (pushedRef.current) {
      window.history.back();
    } else {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    if (!pushedRef.current) {
      window.history.pushState({ searchOverlay: true }, "");
      pushedRef.current = true;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    function onPopState() {
      pushedRef.current = false;
      onClose();
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("popstate", onPopState);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      returnFocusRef.current?.focus();
    };
  }, [open, close, onClose]);

  useEffect(() => {
    if (!open || articles !== null) return;
    let cancelled = false;
    fetch("/api/search")
      .then((response) => {
        if (!response.ok) throw new Error("Search index unavailable");
        return response.json() as Promise<{ articles: SearchArticle[] }>;
      })
      .then((data) => {
        if (!cancelled) setArticles(Array.isArray(data.articles) ? data.articles : []);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, articles]);

  const picks = useMemo(() => {
    if (!articles) return [];
    const featured = articles.filter((article) => article.featured);
    const rest = articles.filter((article) => !article.featured);
    return [...featured, ...rest].slice(0, 4);
  }, [articles]);

  const term = query.trim();
  const suggestions = useMemo(
    () => (articles && term ? searchArticles(articles, term).slice(0, 6) : []),
    [articles, term],
  );
  const rows = term ? suggestions : picks;

  function navigate(href: string) {
    if (pushedRef.current) {
      window.history.replaceState(null, "");
      pushedRef.current = false;
    }
    onClose();
    router.push(href);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 px-3 pt-14 pb-4 sm:pt-24 sm:pb-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search articles"
        className="mx-auto max-h-[calc(100dvh-4.5rem)] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl sm:max-h-[calc(100dvh-8rem)] sm:rounded-[28px] sm:p-7 dark:border-slate-800 dark:bg-[#0d1526] dark:text-slate-100"
      >
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Search articles by title, topic, or tag. Tap outside the search box or press Back to close.
        </p>
        <form
          className="mt-4 flex gap-2 sm:mt-5 sm:gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            navigate(term ? `/search?q=${encodeURIComponent(term)}` : "/search");
          }}
        >
          <input
            ref={inputRef}
            type="search"
            value={query}
            maxLength={100}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles…"
            aria-label="Search articles"
            className="h-12 min-w-0 flex-1 rounded-xl border-2 border-blue-500 bg-white px-4 text-base sm:h-14 sm:rounded-2xl sm:px-5 text-slate-900 outline-none placeholder:text-slate-500 dark:bg-[#0d1526] dark:text-white dark:placeholder:text-slate-400"
          />
          <button
            type="submit"
            aria-label="Search"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500 sm:h-14 sm:w-14 sm:rounded-2xl text-white hover:bg-blue-600"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>
          </button>
        </form>
        <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-2.5">
          <span className="text-sm text-slate-600 sm:text-base dark:text-slate-300">Try:</span>
          {tryTerms.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setQuery(item);
                inputRef.current?.focus();
              }}
              className="min-h-10 rounded-full border border-slate-300 px-3.5 py-1.5 text-sm font-semibold sm:px-5 sm:py-2.5 sm:text-base text-slate-900 hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:text-white dark:hover:text-blue-300"
            >
              {item}
            </button>
          ))}
        </div>
        <h2 className="mt-5 text-sm font-medium sm:mt-7 sm:text-base text-slate-500 dark:text-slate-400">
          {term ? "Suggestions" : "Editor’s picks"}
        </h2>
        {articles === null && !failed && (
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:mt-4 sm:text-base">Loading articles…</p>
        )}
        {failed && (
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:mt-4 sm:text-base">
            Suggestions are unavailable right now. Press Search to open the search page.
          </p>
        )}
        {articles !== null && term && suggestions.length === 0 && (
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:mt-4 sm:text-base">No articles match “{term}” yet.</p>
        )}
        <ul>
          {rows.map((article) => (
            <li key={article.slug} className="border-b border-slate-200 dark:border-slate-800">
              <Link
                href={`/article/${article.slug}`}
                onClick={(event) => {
                  event.preventDefault();
                  navigate(`/article/${article.slug}`);
                }}
                className="grid grid-cols-[88px_1fr] items-baseline gap-2 py-3 sm:grid-cols-[128px_1fr] sm:gap-3 sm:py-4"
              >
                <span className="text-[11px] font-bold tracking-wide sm:text-xs text-blue-600 uppercase dark:text-blue-400">
                  {article.category.title}
                </span>
                <span className="text-[15px] leading-snug font-medium sm:text-lg">{article.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={close}
          className="mt-4 min-h-10 rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold sm:mt-6 sm:px-6 sm:py-3 sm:text-base text-slate-900 hover:border-blue-500 hover:text-blue-600 dark:border-slate-700 dark:text-white dark:hover:text-blue-300"
        >
          Close search
        </button>
      </div>
    </div>
  );
}
