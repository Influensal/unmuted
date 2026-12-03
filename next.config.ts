import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Private plan pages from the prospecting agent live in public/for/<slug>/index.html.
  // Serve them at the clean URL /for/<slug>, and keep them out of search engines.
  async rewrites() {
    return [{ source: "/for/:slug", destination: "/for/:slug/index.html" }];
  },
  async headers() {
    return [{ source: "/for/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
