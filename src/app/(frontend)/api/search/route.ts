import { NextResponse, type NextRequest } from 'next/server';
import { suggest } from '@/lib/catalog/search';
import { asLocale } from '@/lib/i18n/config';

// Gợi ý tức thì cho ô tìm kiếm: GET /api/search?q=ban an&locale=vi → { products, categories }.
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const q = (sp.get('q') ?? '').trim().slice(0, 100);
  const res = await suggest(q, asLocale(sp.get('locale')));
  if (!res) return NextResponse.json({ error: 'CMS_UNAVAILABLE' }, { status: 503 });
  return NextResponse.json(res, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' } });
}
