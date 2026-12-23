"use client";

export default function ContentError({ reset }: { reset: () => void }) {
  return (
    <section className="py-16" role="alert">
      <h1 className="text-3xl font-bold">This page couldn’t load</h1>
      <p className="my-4">Check your connection and try again.</p>
      <button className="rounded-full bg-blue-600 px-5 py-2 text-white" onClick={reset}>
        Try again
      </button>
    </section>
  );
}
