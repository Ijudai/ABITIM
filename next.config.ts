import type { NextConfig } from "next";

/**
 * Baseline security headers. The CSP deliberately omits `default-src`,
 * `script-src` and `style-src`: it only locks framing, base URLs, form targets
 * and plugin content, so it cannot block Next.js chunks, inline bootstrap
 * data, the image optimiser or self-hosted fonts. A nonce-based script policy
 * would require dynamic rendering, which the static site does not use.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // No fingerprinting header; the framework version is not public information.
  poweredByHeader: false,
  images: {
    // Local assets only; no remote host is approved yet.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80],
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
