import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // Allow any HTTPS host — needed because artwork image
        pathname: "/**", // URLs are user-submitted and can come from any domain.
      },
    ],
  },
};

export default nextConfig;
