import Link from "next/link";
export default function Newsletter() {
  return (
    <section className="rounded-3xl bg-blue-600 px-6 py-10 text-center text-white">
      <h2 className="text-3xl font-black">Explore Technology. Discover Tomorrow.</h2>
      <p className="mx-auto mt-3 max-w-2xl text-blue-50">
        Clear, practical coverage of artificial intelligence, technology, gadgets and AI tools.
      </p>
      <a
        href="https://technovadaily.kit.com/signup"
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-block rounded-full bg-white px-6 py-3 font-bold text-blue-700 hover:bg-blue-50"
      >
        Join free
      </a>
      <p className="mt-4 text-sm">Sign up on Kit. Unsubscribe anytime. <Link className="underline" href="/privacy">Privacy policy</Link></p>
    </section>
  );
}
