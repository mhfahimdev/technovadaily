import { contactHref, contactEmail } from "@/lib/site";
export const metadata = {
  title: "Contact",
  description: "Report a correction or contact the TechNovaDaily editorial team.",
  alternates: { canonical: "/contact" },
};
export default function Page() {
  const email = contactHref.startsWith("mailto:");
  return (
    <div className="mx-auto max-w-3xl space-y-5 py-10 text-lg leading-8">
      <h1 className="text-4xl font-black">Contact</h1>
      <p>
        Have a question or a correction for TechNovaDaily? Include the article link, the passage you want us
        to check and a source if you have one.
      </p>
      {!email && (
        <p>
          Our issue tracker is public and requires a GitHub account. Keep personal details and confidential
          information out of your report.
        </p>
      )}
      <a
        className="inline-block rounded-full bg-blue-600 px-5 py-2 font-semibold text-white"
        href={contactHref}
      >
        {email ? "Email " + contactEmail : "Report an issue on GitHub"}
      </a>
    </div>
  );
}
