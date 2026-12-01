import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@payload-config': path.resolve(__dirname, 'src/payload.config.ts'),
      '@': path.resolve(__dirname, 'src'),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    // Test tích hợp (*.int.test.ts) cần Postgres: chạy bằng `npm run test:int`.
    exclude: ['**/node_modules/**', 'src/**/*.int.test.ts'],
  },
});
