import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif","image/webp"], remotePatterns: [{protocol:"https",hostname:"cdn.sanity.io",pathname:"/images/**"}] },
  async headers() {
    return [{ source: "/:path*", headers: [
      {key:"X-Content-Type-Options",value:"nosniff"},
      {key:"Referrer-Policy",value:"strict-origin"},
      {key:"X-Frame-Options",value:"DENY"},
      {key:"Strict-Transport-Security",value:"max-age=63072000; includeSubDomains; preload"},
      {key:"Cross-Origin-Opener-Policy",value:"same-origin"},
      {key:"Cross-Origin-Resource-Policy",value:"same-origin"},
      {key:"Content-Security-Policy-Report-Only",value:"default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://va.vercel-scripts.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://cdn.sanity.io; font-src 'self' data:; connect-src 'self' https://*.apicdn.sanity.io https://www.google-analytics.com https://region1.google-analytics.com https://vitals.vercel-insights.com; object-src 'none'; worker-src 'self' blob:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"},
      {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()"},
    ] }];
  },
};

export default nextConfig;
