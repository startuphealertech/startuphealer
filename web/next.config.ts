import type { NextConfig } from "next";

// Backend base URL (server-side only). Browser always calls same-origin `/api/v1/*`,
// which is proxied here -> no CORS issues and httpOnly auth cookies stay first-party.
const API_URL = (process.env.API_URL || "http://localhost:5000").replace(/\/$/, "");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Hide the development-only Next.js on-screen indicator (the "N" / "Insights" button).
  // Only affects `next dev`; compile and runtime error overlays still appear, and the
  // security advisory check below (`agentUpgrade`) stays enabled.
  devIndicators: false,
  experimental: {
    // Keep `next dev` / `next build` checking for Next.js security advisories (the default policy), set by `next upgrade --agent=security`.
    agentUpgrade: "security",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Home page stock photography (see src/data/home.ts). Remove once replaced with local team photos.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [{ source: "/api/v1/:path*", destination: `${API_URL}/api/v1/:path*` }];
  },
  async redirects() {
    return [
      // "Testimonials" was renamed to "Success Stories" — keep old links & SEO juice.
      { source: "/testimonials", destination: "/success-stories", permanent: true },
      // Services page update: renamed / split service pages keep their old links working.
      { source: "/services/web-design-development", destination: "/services/website-design-development", permanent: true },
      { source: "/services/trademark-company-registration", destination: "/services/trademark-registration", permanent: true },
      // The four service categories are now sections of /services (sticky tab bar) instead of separate pages.
      { source: "/services/start-your-business", destination: "/services#start-your-business", permanent: true },
      { source: "/services/protect-and-build-credibility", destination: "/services#protect-and-build-credibility", permanent: true },
      { source: "/services/raise-funds-and-grow", destination: "/services#raise-funds-and-grow", permanent: true },
      { source: "/services/build-your-digital-presence", destination: "/services#build-your-digital-presence", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
