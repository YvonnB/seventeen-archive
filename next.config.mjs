/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  // Full static export: `npm run build` produces the deployable `out/` folder.
  output: 'export',
  images: {
    unoptimized: true,
  },
  // GitHub Pages serves `/repo/` URLs from a project site. Set
  // NEXT_PUBLIC_BASE_PATH=/seventeen-archive (or uncomment the line below)
  // when deploying under a sub-path. Leave empty for a user/custom domain.
  // basePath: '/seventeen-archive',
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
