import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="text-4xl font-black">Privacy Policy</h1>
      <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700 dark:text-slate-300">
        <p>{"TechNovaDaily respects your privacy."}</p>
        <p>{"Newsletter signup is handled through Kit, our newsletter provider. If you join the newsletter, your email address is used to send TechNovaDaily emails, and you can unsubscribe at any time."}</p>
        <p>{"We do not sell personal information. Analytics and advertising tools, if added later, will be described on this page before use."}</p>
      </div>
    </div>
  );
}
