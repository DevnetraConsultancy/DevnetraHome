import path from 'node:path';
import { fileURLToPath } from 'node:url';

const STUDY = 'https://devnetra-study.pages.dev';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root to this folder (a stray package-lock.json in the user's home dir confused Turbopack).
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      { source: '/geography', destination: `${STUDY}/geography/`, permanent: true },
      { source: '/geography/', destination: `${STUDY}/geography/`, permanent: true },
      { source: '/geography/:path*', destination: `${STUDY}/geography/:path*`, permanent: true },
      { source: '/geomap', destination: `${STUDY}/geography/`, permanent: true },
      { source: '/geomap/', destination: `${STUDY}/geography/`, permanent: true },
      { source: '/geomap/:path*', destination: `${STUDY}/geography/:path*`, permanent: true },
      { source: '/math', destination: `${STUDY}/math`, permanent: true },
      { source: '/polity', destination: `${STUDY}/polity`, permanent: true },
      { source: '/static-gk', destination: `${STUDY}/static-gk`, permanent: true },
      { source: '/reasoning', destination: `${STUDY}/reasoning`, permanent: true },
    ];
  },
};

export default nextConfig;
