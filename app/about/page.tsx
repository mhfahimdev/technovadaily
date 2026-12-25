import type { Metadata } from "next";
export const metadata: Metadata = { title: "About", description: "About TechNovaDaily: clear, practical AI and technology coverage without hype or fake reviews.", alternates: { canonical: "/about" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="text-4xl font-black">About TechNovaDaily</h1>
      <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700 dark:text-slate-300">
        <p>{"TechNovaDaily is a global English-language technology and AI publication."}</p>
        <p>{"We publish clear, practical coverage of artificial intelligence, technology news, gadgets, reviews, AI tools, guides, comparisons and future tech."}</p>
        <p>{"Our goal is simple: explain technology clearly, without hype and without fake reviews."}</p>
      </div>
    </div>
  );
}
