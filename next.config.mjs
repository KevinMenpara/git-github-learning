/** @type {import('next').NextConfig} */
// Static export for GitHub Pages. The deploy workflow sets the base path
// ("/git-github-learning" on github.io, empty with a custom domain).
const nextConfig = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
