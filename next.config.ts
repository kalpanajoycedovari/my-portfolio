import type { NextConfig } from "next";
import { contentSecurityPolicy } from "./src/security/csp";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: {
    PORTFOLIO_BUILD_YEAR: String(new Date().getUTCFullYear()),
  },
  async redirects() {
    return [
      { source: "/projects/:path*", destination: "/#work", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/education", destination: "/#education", permanent: true },
      { source: "/contact", destination: "/", permanent: true },
      { source: "/blog/:path*", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy() },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
        ],
      },
    ];
  },
};

export default nextConfig;
