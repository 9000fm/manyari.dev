import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/Flavio-Manyari-CV-ATS.pdf", destination: "/Flavio-Manyari-CV.pdf", permanent: true },
      { source: "/Flavio-Manyari-CV-ATS-ES.pdf", destination: "/Flavio-Manyari-CV-ES.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
