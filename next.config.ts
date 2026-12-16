import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    // Gyroscope/accelerometer stay available to this origin for mobile 360° viewing.
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Shoot cover photos uploaded to Supabase Storage (public "shoots" bucket).
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  /**
   * QR code target. Printed QR codes point to /qr, so where they lead can be
   * changed here at any time without reprinting (temporary redirect on purpose).
   * The UTM tags let site analytics count QR scans.
   */
  async redirects() {
    return [
      { source: "/shoots", destination: "/work", permanent: true },
      {
        source: "/qr",
        destination: "/?utm_source=qr&utm_medium=qr_code&utm_campaign=spotvibe_qr",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
