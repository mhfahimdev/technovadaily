import Contact from "@/components/Contact";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Contact", description: "Contact TechNovaDaily for editorial corrections, partnerships, advertising and technical support.", alternates: { canonical: "/contact" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="text-4xl font-black">Contact</h1>
      <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700 dark:text-slate-300">
        <p>{"For editorial questions, corrections and partnership enquiries, please contact the TechNovaDaily Editorial Team."}</p>
        <p>{"Corrections matter to us. If you spot an error, tell us the article title and what should be checked."}</p>
      </div>
      <Contact />
    </div>
  );
}
