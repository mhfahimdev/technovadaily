import Analytics from "@/components/Analytics";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import {
  indexable,
  socialLinks,
  siteDescription,
  siteLogo,
  siteName,
  siteOgImage,
  siteUrl,
} from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  robots: indexable ? undefined : { index: false, follow: false },
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName} — Explore Technology. Discover Tomorrow.`, template: `%s | ${siteName}` },
  description: siteDescription,
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg", apple: "/favicon.svg" },
  openGraph: {
    type: "website",
    siteName,
    title: siteName,
    description: siteDescription,
    url: "/",
    images: [{ url: siteOgImage, width: 1200, height: 630, alt: siteName }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: [siteOgImage],
  },
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const measurement = process.env.GA4_MEASUREMENT_ID;
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: siteUrl,
    sameAs: socialLinks.map((url) => url.href),
    logo: `${siteUrl}${siteLogo}`,
    description: siteDescription,
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:bg-white focus:p-3 focus:text-black"
        >
          Skip to content
        </a>
        <Header />
        <main id="content" className="mx-auto min-h-screen max-w-6xl px-4">
          {children}
        </main>
        <Footer />
        {indexable && measurement && /^G-[A-Z0-9]+$/.test(measurement) && <Analytics id={measurement} />}
      </body>
    </html>
  );
}
