import Link from "next/link";
export default function CategoryPill({ slug, title }: { slug: string; title: string }) {
  return <Link href={`/category/${slug}`} className="text-[11px] font-extrabold tracking-[0.09em] text-[#2563eb] uppercase hover:underline dark:text-[#5b8cff]">{title}</Link>;
}
