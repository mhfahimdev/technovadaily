import type { Metadata } from "next";
export const metadata: Metadata = { title: "Affiliate Disclosure", description: "Learn how TechNovaDaily uses affiliate links and separates commissions from editorial decisions.", alternates: { canonical: "/affiliate-disclosure" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="text-4xl font-black">Affiliate Disclosure</h1>
      <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700 dark:text-slate-300">
        <p>Some links on TechNovaDaily may be affiliate links. If you buy through them, we may earn a commission at no extra cost to you.</p>
        <p>Affiliate links never decide our verdicts. We do not accept payment for positive reviews, and sponsored content, if ever published, will be clearly labelled.</p>
        <p>Prices, plans and availability change often. Always check the official page before buying.</p>
      </div>
    </div>
  );
}
