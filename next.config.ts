import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: let phones on the same Wi-Fi load the dev server's scripts
  // (e.g. http://192.168.1.128:3000). Without this, Next.js blocks them and the
  // page loads without JavaScript, so animations and buttons don't work.
  allowedDevOrigins: ["192.168.1.128", "192.168.*.*"],
};

export default nextConfig;
