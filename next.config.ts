import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false, // Tắt Strict Mode để tránh double mount với WebSocket
};

export default nextConfig;
