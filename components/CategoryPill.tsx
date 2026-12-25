import Link from "next/link";
export default function CategoryPill({ slug, title }: { slug: string; title: string }) {
  return <Link href={`/category/${slug}`} className="inline-flex min-h-6 items-center py-1 text-[11px] font-extrabold tracking-[0.09em] text-[#2563eb] uppercase hover:underline dark:text-[#93c5fd]">{title}</Link>;
}
