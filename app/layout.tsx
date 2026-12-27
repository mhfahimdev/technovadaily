import { Suspense } from "react";
import Metrics from "@/components/Metrics";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { indexable, siteDescription, siteLogo, siteName, siteOgImage, siteUrl } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  robots: indexable ? undefined : { index: false, follow: false },
  referrer: "strict-origin",
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName} — Explore Technology. Discover Tomorrow.`, template: `%s | ${siteName}` },
  description: siteDescription,
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  manifest: "/manifest.webmanifest",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg", apple: "/apple-icon" },
  openGraph: {
    type: "website",
    siteName,
    title: siteName,
    description: siteDescription,
    url: "/",
    images: [{ url: siteOgImage, width: 1200, height: 630, alt: siteName }],
  },
  twitter: { card: "summary_large_image", title: siteName, description: siteDescription, images: [siteOgImage] },
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: siteUrl,
    logo: `${siteUrl}${siteLogo}`,
    description: siteDescription,
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:z-20 focus:bg-white focus:p-3 focus:text-black">Skip to content</a>
        {process.env.NEXT_PUBLIC_GA_ID && <script dangerouslySetInnerHTML={{__html:"window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)}"}} />}
        <Header />
        <main id="content" tabIndex={-1} className="mx-auto max-w-[1240px] px-4 sm:px-5">{children}</main>
        <Footer />
        <Suspense fallback={null}><Metrics /></Suspense>
        <Analytics />
      </body>
    </html>
  );
}
