import type { NextConfig } from "next";

const RECLAMOS_APP_URL = "https://sugerencias-cantera.vercel.app";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.18.50"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/reclamos",
        destination: `${RECLAMOS_APP_URL}/reclamos`,
      },
      {
        source: "/reclamos/:path*",
        destination: `${RECLAMOS_APP_URL}/reclamos/:path*`,
      },
      {
        source: "/rrhh",
        destination: `${RECLAMOS_APP_URL}/rrhh`,
      },
      {
        source: "/rrhh/:path*",
        destination: `${RECLAMOS_APP_URL}/rrhh/:path*`,
      },
      {
        source: "/rrhh-static/:path*",
        destination: `${RECLAMOS_APP_URL}/rrhh-static/:path*`,
      },
    ];
  },
};

export default nextConfig;