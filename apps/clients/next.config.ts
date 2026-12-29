import path from "node:path";
import type { NextConfig } from "next";

const monorepoRoot = path.join(__dirname, "../..");

const nextConfig: NextConfig = {
  transpilePackages: ["@vantage/api-client", "@vantage/ui", "@vantage/utils"],
  outputFileTracingRoot: monorepoRoot,
  reactCompiler: true,
  // Some redirect tools encode the "#" of "/tbm#quote", which asks for a page named
  // "tbm%23quote". Send those visitors to the page, keeping their query string.
  redirects: async () => [
    { source: "/:page(tbm-primes|tbm|top10){/}?(%23.*)", destination: "/:page", permanent: false },
    { source: "/(%23.*)", destination: "/", permanent: false },
  ],
  turbopack: {
    root: monorepoRoot,
  },
  images: {
    // Brand + partner logos are first-party SVGs served from /public. They must
    // be allowed through the image optimizer (sandboxed CSP keeps them inert).
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
