import { ReadingList } from "@/components/Bookmarks";
import { getArticles } from "@/lib/articles";

export const metadata = {
  title: "Bookmarks",
  alternates: { canonical: "/bookmarks" },
  robots: { index: false },
};

export default async function Bookmarks() {
  const articles = await getArticles();
  return (
    <section className="mx-auto max-w-3xl py-12">
      <h1 className="text-4xl font-black tracking-tight">Bookmarks</h1>
      <p className="my-6 text-slate-600 dark:text-slate-300">
        Stories you save stay in this browser on this device.
      </p>
      <ReadingList
        articles={articles.map(({ slug, title, category }) => ({
          slug,
          title,
          category,
        }))}
      />
    </section>
  );
}
