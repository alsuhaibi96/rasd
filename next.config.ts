import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  serverExternalPackages: ["pg"],
  async redirects() {
    // The login page was removed; old bookmarks/QR codes land on thresholds.
    return [{ source: "/login", destination: "/thresholds", permanent: false }];
  },
  async headers() {
    return ["/geo/:file*", "/vendor/:path*"].map((source) => ({ source, headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] }));
  },
};

export default nextConfig;
