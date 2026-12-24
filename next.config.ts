import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Sites that may show this app in a frame, e.g. "'self' https://example.com".
 * Read at build time.
 */
const frameAncestors = process.env.CSP_FRAME_ANCESTORS?.trim() || "'self'";
if (/[;\r\n]/.test(frameAncestors)) {
  throw new Error(
    "CSP_FRAME_ANCESTORS must be a space-separated list of sites without semicolons.",
  );
}

/*
 * The pages are static, so inline scripts cannot carry a nonce and
 * 'unsafe-inline' is needed. For a stricter policy, see
 * https://nextjs.org/docs/app/guides/content-security-policy
 *
 * Add the origins of your own services here: APIs to `connect-src`, remote
 * images to `img-src`, analytics to `script-src`.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "frame-src https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors ${frameAncestors}`,
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  // Browsers ignore this header on plain HTTP, so localhost is not affected.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  headers: async () => [{ source: "/(.*)", headers: securityHeaders }],

  // Import .svg files as React components, with Turbopack and with webpack.
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
};

export default nextConfig;
