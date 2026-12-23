import type { Article } from "@/lib/articles";
export default function ReviewNotes({ article }: { article: Article }) {
  const { methodology, pros, cons, verdict } = article;
  if (!methodology && !pros?.length && !cons?.length && !verdict) return null;
  return (
    <section className="mt-8 space-y-4 rounded-2xl border p-5">
      <h2 className="text-2xl font-bold">Review summary</h2>
      {methodology && (
        <p>
          <strong>How we reviewed it</strong> {methodology}
        </p>
      )}
      {[
        ["Pros", pros],
        ["Cons", cons],
      ].map(
        ([label, items]) =>
          Array.isArray(items) &&
          items.length > 0 && (
            <div key={String(label)}>
              <h3 className="font-bold">{label}</h3>
              <ul className="list-disc pl-6">
                {items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ),
      )}
      {verdict && (
        <p>
          <strong>Verdict</strong> {verdict}
        </p>
      )}
    </section>
  );
}
