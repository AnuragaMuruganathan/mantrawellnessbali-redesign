import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Images are pre-sized WebP files in /public/img with their own srcSet,
  // so the Vercel Image Optimization service is not needed.
  images: { unoptimized: true },
};

export default nextConfig;
