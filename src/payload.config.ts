import path from 'path';
import { fileURLToPath } from 'url';
import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { s3Storage } from '@payloadcms/storage-s3';
import { vi } from '@payloadcms/translations/languages/vi';
import { en } from '@payloadcms/translations/languages/en';
import sharp from 'sharp';

import { Users } from './payload/collections/Users';
import { Media } from './payload/collections/Media';
import { Categories } from './payload/collections/Categories';
import { ProductCollections } from './payload/collections/ProductCollections';
import { Products } from './payload/collections/Products';
import { ProductImports } from './payload/collections/ProductImports';
import { Pages } from './payload/collections/Pages';
import { Posts } from './payload/collections/Posts';
import { Leads } from './payload/collections/Leads';
import { Appointments } from './payload/collections/Appointments';
import { Orders } from './payload/collections/Orders';
import { AuditLogs } from './payload/collections/AuditLogs';
import { SiteSettings } from './payload/globals/SiteSettings';
import { Navigation } from './payload/globals/Navigation';
import { Footer } from './payload/globals/Footer';
import { Homepage } from './payload/globals/Homepage';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// Ảnh: dev lưu ổ đĩa local (thư mục /media). Khi có đủ biến S3_* (Cloudflare R2) thì tự chuyển sang S3.
const useS3 = Boolean(process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY);

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
  secret: process.env.PAYLOAD_SECRET || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " – Linh's Furniture Admin" },
    importMap: { baseDir: path.resolve(dirname) },
    components: {
      beforeDashboard: ['/payload/components/Dashboard#Dashboard'],
    },
  },
  i18n: { supportedLanguages: { vi, en }, fallbackLanguage: 'vi' },
  localization: {
    locales: [
      { code: 'vi', label: 'Tiếng Việt' },
      { code: 'en', label: 'English' },
    ],
    defaultLocale: 'vi',
    fallback: true,
  },
  collections: [Products, ProductImports, Categories, ProductCollections, Media, Pages, Posts, Leads, Appointments, Orders, Users, AuditLogs],
  globals: [SiteSettings, Homepage, Navigation, Footer],
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // Dev: tự đồng bộ schema (push). Production: dùng `npm run payload migrate`.
    push: process.env.PAYLOAD_DB_PUSH !== 'false',
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  plugins: [
    s3Storage({
      enabled: useS3,
      collections: { media: true, 'product-imports': { prefix: 'imports' } },
      bucket: process.env.S3_BUCKET || '',
      config: {
        endpoint: process.env.S3_ENDPOINT,
        region: process.env.S3_REGION || 'auto',
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
});
