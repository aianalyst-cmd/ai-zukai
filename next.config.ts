import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind の小さな CSS を HTML に含め、初回表示のレンダリングブロックを減らす
  experimental: {
    inlineCss: true,
  },
};

export default nextConfig;
