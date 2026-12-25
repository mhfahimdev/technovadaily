import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy", description: "How TechNovaDaily handles personal data, analytics consent, newsletter signups and contact messages.", alternates: { canonical: "/privacy" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="text-4xl font-black">Privacy Policy</h1>
      <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700 dark:text-slate-300">
        <p>{"TechNovaDaily respects your privacy."}</p>
        <p>{"Newsletter signup is handled through Kit, our newsletter provider. If you join the newsletter, your email address is used to send TechNovaDaily emails, and you can unsubscribe at any time."}</p>
        <p>We do not sell personal information. Resend processes your contact details and message to deliver your enquiry. Upstash stores short-lived hashes to limit spam and repeated requests.</p>
        <p>Where enabled, optional analytics require your consent below. Vercel measures visits and page speed. Google Analytics may use cookies and device identifiers. We record page paths and interaction types, excluding search text and form values. You can withdraw consent below and clear existing cookies in your browser. We store your preference on this device.</p>
      </div>
    </div>
  );
}
