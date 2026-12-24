import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { remotePatterns: [new URL("https://cdn.sanity.io/images/**")] },
};

export default nextConfig;
