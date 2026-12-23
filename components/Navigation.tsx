"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Category } from "@/lib/articles";

export default function Navigation({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <nav
      aria-label="Sections"
      className="order-3 w-full text-sm font-medium md:order-2 md:w-auto md:flex-1"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        type="button"
        ref={trigger}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="sections"
        className="flex items-center gap-2 py-1 md:hidden"
      >
        {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />} Sections
      </button>
      <div
        id="sections"
        className={
          (open ? "grid" : "hidden") + " grid-cols-2 gap-x-4 gap-y-2 py-2 md:flex md:flex-wrap md:py-0"
        }
      >
        {categories.map((item) => (
          <Link
            key={item.slug}
            className="py-1 hover:text-blue-600"
            onClick={() => setOpen(false)}
            href={`/category/${item.slug}`}
          >
            {item.title}
          </Link>
        ))}
        <Link className="py-1 hover:text-blue-600" onClick={() => setOpen(false)} href="/ai-tools">
          Tools directory
        </Link>
        <a href="https://technovadaily.kit.com/signup" className="py-1 font-semibold text-blue-600 sm:hidden">
          Subscribe
        </a>
      </div>
    </nav>
  );
}
