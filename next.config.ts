import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Imagens de demonstração usadas pelos exemplos oficiais do shadcn no catálogo.
    remotePatterns: [
      new URL("https://avatar.vercel.sh/**"),
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
