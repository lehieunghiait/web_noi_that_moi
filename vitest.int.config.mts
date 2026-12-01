import path from 'node:path';
import { defineConfig } from 'vitest/config';

// Test tích hợp với Payload + Postgres thật (DATABASE_URL trong .env, đã `npm run migrate`). Chạy tuần tự.
export default defineConfig({
  resolve: {
    alias: {
      '@payload-config': path.resolve(__dirname, 'src/payload.config.ts'),
      '@': path.resolve(__dirname, 'src'),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.int.test.ts'],
    testTimeout: 60_000,
    hookTimeout: 120_000,
    fileParallelism: false,
  },
});
