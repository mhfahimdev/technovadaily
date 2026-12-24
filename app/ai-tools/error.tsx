"use client";
export default function ErrorPage({reset}:{reset:()=>void}) {
  return <div className="py-10" role="alert">Unable to load tools. <button className="underline" onClick={reset}>Try again</button></div>;
}
