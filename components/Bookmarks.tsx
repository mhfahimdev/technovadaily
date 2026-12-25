"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import type { Article } from "@/lib/articles";

const key = "technovadaily:bookmarks";
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(key, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(key, update);
  };
}
function read() {
  try {
    return localStorage.getItem(key) || "[]";
  } catch {
    return "[]";
  }
}
function parse(value: string): string[] {
  try {
    const data = JSON.parse(value);
    return Array.isArray(data)
      ? data.filter((slug) => typeof slug === "string")
      : [];
  } catch {
    return [];
  }
}
function useBookmarks() {
  const value = useSyncExternalStore(subscribe, read, () => "");
  return value ? parse(value) : null;
}

export function BookmarkIcon({ saved = false }: { saved?: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.9"
      fill={saved ? "currentColor" : "none"}
      aria-hidden="true"
    >
      <path
        strokeLinejoin="round"
        d="M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z"
      />
    </svg>
  );
}

export function SaveButton({ slug, title }: Pick<Article, "slug" | "title">) {
  const saved = useBookmarks()?.includes(slug) ?? false;
  const [failed, setFailed] = useState(false);
  function toggle() {
    const entries = parse(read());
    const next = entries.includes(slug)
      ? entries.filter((s) => s !== slug)
      : [slug, ...entries];
    try {
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event(key));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }
  return (
    <div>
      <button
        type="button"
        onClick={toggle}
        aria-label={"Save article: " + title}
        aria-pressed={saved}
        className="flex min-h-9 items-center gap-1.5 rounded-full border border-slate-200 px-3 text-xs font-semibold hover:border-blue-500 aria-pressed:text-blue-600 dark:border-slate-700 dark:aria-pressed:text-blue-400"
      >
        <BookmarkIcon saved={saved} />
        {saved ? "Saved" : "Save"}
      </button>
      {failed && (
        <span role="alert" className="text-xs">
          Allow browser storage to save.
        </span>
      )}
    </div>
  );
}

export function ReadingList({
  articles,
}: {
  articles: Pick<Article, "slug" | "title" | "category">[];
}) {
  const saved = useBookmarks();
  if (!saved) return <p role="status">Loading bookmarks…</p>;
  const index = new Map(articles.map((a) => [a.slug, a]));
  return saved.length ? (
    <ul className="divide-y divide-slate-200 dark:divide-slate-800">
      {saved.map((slug) => {
        const article = index.get(slug);
        return (
          <li
            key={slug}
            className="flex items-center justify-between gap-4 py-6"
          >
            {article ? (
              <div>
                <p className="mb-2 text-sm font-bold text-blue-600 dark:text-blue-400">
                  {article.category.title}
                </p>
                <Link
                  href={"/article/" + slug}
                  className="text-xl font-bold hover:underline"
                >
                  {article.title}
                </Link>
              </div>
            ) : (
              <p>Article unavailable</p>
            )}
            <SaveButton
              slug={slug}
              title={article?.title || "Unavailable article"}
            />
          </li>
        );
      })}
    </ul>
  ) : (
    <p>
      No saved articles yet.{" "}
      <Link className="underline" href="/">
        Browse the latest stories
      </Link>
    </p>
  );
}
