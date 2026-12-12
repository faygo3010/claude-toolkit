import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Portfolio images are uploaded through admin server actions (4MB cap
    // in src/lib/uploads.ts, plus room for the form fields).
    serverActions: { bodySizeLimit: "5mb" },
  },
  images: {
    // Portfolio images uploaded to Vercel Blob.
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
};

export default nextConfig;
