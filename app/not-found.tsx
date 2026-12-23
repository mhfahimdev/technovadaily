import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-5xl font-black">Page not found</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-300">
        The page you are looking for does not exist.
      </p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-blue-600 px-6 py-3 font-bold text-white">
        Go to homepage
      </Link>
    </div>
  );
}
