import type { NextConfig } from "next";

// `STATIC_EXPORT=1 npm run build` produces a fully static site in /out
// (used for the private preview). A normal `npm run build` targets Vercel/Node.
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isStatic
    ? { output: "export", assetPrefix: ".", images: { unoptimized: true } }
    : { images: { formats: ["image/avif", "image/webp"] } }),
};

export default nextConfig;
