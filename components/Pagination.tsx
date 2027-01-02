import Link from "next/link";
export default function Pagination({ base, current, total }: { base: string; current: number; total: number }) {
  if (total < 2) return null;
  const link = (page: number) => page === 1 ? base : `${base}${base.includes("?") ? "&" : "?"}page=${page}`;
  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-3">
      {current > 1 && <Link className="inline-flex min-h-11 items-center px-2 font-semibold text-blue-600 dark:text-blue-300" href={link(current - 1)}>Previous</Link>}
      <span className="text-sm text-slate-500 dark:text-slate-400">Page {current} of {total}</span>
      {current < total && <Link className="inline-flex min-h-11 items-center px-2 font-semibold text-blue-600 dark:text-blue-300" href={link(current + 1)}>Next</Link>}
    </nav>
  );
}
