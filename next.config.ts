import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve local logos as AVIF/WebP when the browser supports them,
    // and allow favicon fallbacks from Google's favicon service.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "www.google.com", pathname: "/s2/favicons/**" },
    ],
  },
};

export default nextConfig;
