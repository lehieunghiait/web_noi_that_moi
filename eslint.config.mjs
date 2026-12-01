import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const eslintConfig = [
  { ignores: ['.next/**', 'node_modules/**', 'media/**', 'src/payload-types.ts', 'src/migrations/**', 'src/app/(payload)/admin/importMap.js', 'next-env.d.ts'] },
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    // Component admin của Payload: link <a> tới /admin/* là chủ ý (Payload tự điều hướng), không phải trang Next.
    files: ['src/payload/**'],
    rules: { '@next/next/no-html-link-for-pages': 'off' },
  },
];

export default eslintConfig;
