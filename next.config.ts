// next.config.mjs
/** @type {import('next').NextConfig} */

// next.config.ts
/** @type {import('next').NextConfig} */
const nextConfig: import("next").NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/**",
      },
    ],
    deviceSizes: [480, 640, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    formats: ["image/avif", "image/webp"],
    unoptimized: true, // Cloudinary gère f_auto / q_auto, Next.js ne re-fetche plus
  },
  experimental: {
    typedRoutes: true,
  },
  compress: true,
};

export default nextConfig;
