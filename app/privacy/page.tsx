import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy", description: "How TechNovaDaily handles newsletter subscriptions, cookies and analytics choices.", alternates: { canonical: "/privacy" } };
export default function Page() {
  return (
    <div className="mx-auto max-w-3xl py-10">
      <h1 className="text-4xl font-black">Privacy Policy</h1>
      <div className="mt-6 space-y-5 text-lg leading-8 text-slate-700 dark:text-slate-300">
        <p>{"TechNovaDaily respects your privacy."}</p>
        <p>{"Newsletter signup is handled through Kit, our newsletter provider. If you join the newsletter, your email address is used to send TechNovaDaily emails, and you can unsubscribe at any time."}</p>
        <p>{"We do not sell personal information. When Google Analytics is available, you can opt in using the control below. Google then uses analytics cookies and receives browsing and page performance data. We use aggregate article views to rank popular stories. Disable analytics in the footer to stop future collection on this browser. Clear browser data to remove existing cookies."}</p>
        <p>Your theme and analytics choices are stored in this browser. Public GitHub issue reports are visible to others. Avoid posting personal information.</p>
      </div>
    </div>
  );
}
