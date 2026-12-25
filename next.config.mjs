/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  experimental: { serverActions: { bodySizeLimit: '4mb' } },
  poweredByHeader: false,
};
export default nextConfig;
