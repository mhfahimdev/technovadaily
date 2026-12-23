import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms", description: "Read the terms for using TechNovaDaily articles, guides and reviews.", alternates: { canonical: "/terms" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="text-4xl font-black">Terms</h1>
      <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700 dark:text-slate-300">
        <p>{"By using TechNovaDaily, you agree to use the site lawfully and respectfully."}</p>
        <p>{"Articles are for general information. Product prices, plans and features change often, so check official pages before buying or paying."}</p>
        <p>{"Content may not be copied in full without permission. Short quotations with a clear link back are welcome."}</p>
      </div>
    </div>
  );
}
