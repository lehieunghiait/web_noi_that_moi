import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/gio-hang', '/thanh-toan', '/dat-hang-thanh-cong', '/tim-kiem'] }], sitemap: `${SITE.url}/sitemap.xml` };
}
