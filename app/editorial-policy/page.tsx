import type { Metadata } from "next";
export const metadata: Metadata = { title: "Editorial Policy", description: "TechNovaDaily editorial policy: accuracy, corrections, review methodology and independence.", alternates: { canonical: "/editorial-policy" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="text-4xl font-black">Editorial Policy</h1>
      <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700 dark:text-slate-300">
        <p>TechNovaDaily publishes original, fact-checked coverage of artificial intelligence and technology. We link sources for factual reporting and label forecasts, company claims and comparisons clearly.</p>
        <p>We do not publish fake reviews, invented ratings or hands-on claims we have not tested. Plan and feature reviews say what they are based on.</p>
        <p>When we make an error, we correct it and show an updated date on the article. Readers can report errors through the contact page.</p>
      </div>
    </div>
  );
}
