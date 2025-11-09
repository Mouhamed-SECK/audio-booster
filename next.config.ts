import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Static site generation
  images: {
    unoptimized: true, // Required for static export
  },
  // Enable static generation for all pages
  trailingSlash: true,
};

export default nextConfig;
