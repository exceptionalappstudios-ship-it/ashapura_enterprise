import type { NextConfig } from 'next';
import path from 'node:path';

// The site is served by GitHub Pages at /ashapura_enterprise/.
// Override with BASE_PATH='' for a root domain.
const basePath = process.env.BASE_PATH ?? '/ashapura_enterprise';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // content lives in ../src (shared with the old static build)
  turbopack: { root: path.join(__dirname, '..') },
  outputFileTracingRoot: path.join(__dirname, '..'),
};

export default nextConfig;
