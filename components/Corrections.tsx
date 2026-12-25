import Link from "next/link";
import { formatDate, type Article } from "@/lib/articles";

export default function Corrections({ corrections }: { corrections?: Article["corrections"] }) {
  return (
    <aside className="mt-10 rounded-2xl border border-slate-200 p-5 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-300">
      <strong className="text-slate-900 dark:text-white">Corrections:</strong>{" "}
      {corrections?.length ? (
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {corrections.map((correction) => (
            <li key={correction._key}>
              {correction.date && <>{formatDate(correction.date)} — </>}
              {correction.note}
            </li>
          ))}
        </ul>
      ) : (
        <>we update articles when facts, prices or plans change and show the updated date above.</>
      )}{" "}
      Spot an error?{" "}
      <Link href="/contact" className="font-semibold text-blue-600 dark:text-blue-300">Contact us</Link> with the article title.
    </aside>
  );
}
