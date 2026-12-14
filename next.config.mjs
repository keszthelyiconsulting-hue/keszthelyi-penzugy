/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/ezustevek", destination: "https://www.ezustevekmagazin.hu/", permanent: true },
      { source: "/ezustevek/2026-december", destination: "https://www.ezustevekmagazin.hu/", permanent: true },
    ];
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
