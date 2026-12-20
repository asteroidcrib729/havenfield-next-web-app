import type { NextConfig } from "next";
const config: NextConfig = {
  // Use .local/.next locally; Vercel's Next.js builder expects .next at build root.
  distDir: process.env.VERCEL ? ".next" : ".local/.next",
  agentRules: false,
  devIndicators: false,
  poweredByHeader: false,
  htmlLimitedBots: /.*/,
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  serverExternalPackages: ["pg"],
  outputFileTracingExcludes: {
    "/*": [
      "./.local/.cache/**/*",
      "./.local/.data/**/*",
      "./.local/test-results/**/*",
      "./docs/**/*",
      "./tests/**/*",
      "./.env*",
    ],
  },
  images: {
    qualities: [60, 75],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};
export default config;
