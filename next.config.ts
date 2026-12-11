import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // The home page used to live at /home as well as /.
      { source: "/home", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
