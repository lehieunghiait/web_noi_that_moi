import { withPayload } from '@payloadcms/next/withPayload';

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
  poweredByHeader: false,
  // Docker: build gọn (server.js + node_modules tối thiểu). Netlify/Vercel không cần.
  ...(process.env.NEXT_OUTPUT_STANDALONE === '1' ? { output: 'standalone' } : {}),
  // App có 2 root layout ((frontend) và (payload)) → dùng src/app/global-not-found.tsx cho URL không tồn tại.
  experimental: { globalNotFound: true },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
