import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "About", description: "Learn about the TechNovaDaily team, mission and approach to technology reporting.", alternates: { canonical: "/about" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="text-4xl font-black">About TechNovaDaily</h1>
      <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700 dark:text-slate-300">
        <p>{"TechNovaDaily is a global English-language technology and AI publication."}</p>
        <p>{"We publish clear, practical coverage of artificial intelligence, technology news, gadgets, reviews, AI tools, guides, comparisons and future tech."}</p>
        <p>{"Our goal is simple: explain technology clearly, without hype and without fake reviews."}</p>
        <p>Meet the <Link className="underline" href="/author/technovadaily-editorial-team">editorial team</Link>, read our <Link className="underline" href="/editorial-policy">editorial standards</Link> or <Link className="underline" href="/contact">report a correction</Link>.</p>
      </div>
    </div>
  );
}
