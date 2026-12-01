import { NextResponse } from 'next/server';
import { getPayload } from 'payload';
import config from '@payload-config';
import { createRateLimiter, clientIp } from '@/lib/checkout/rateLimit';
import { loadPricingProducts } from '@/lib/checkout/server';

export const dynamic = 'force-dynamic';

const limiter = createRateLimiter({ limit: 120, windowMs: 60_000 });

/** Tuỳ chọn biến thể + giá + tồn kho của một sản phẩm (nút "Thêm vào giỏ" ở trang danh sách). */
export async function GET(request: Request) {
  if (!limiter.hit(clientIp(request.headers)).ok) return NextResponse.json({ ok: false, code: 'RATE_LIMITED' }, { status: 429 });
  const url = new URL(request.url);
  const id = url.searchParams.get('id') ?? '';
  const locale = url.searchParams.get('locale') === 'en' ? 'en' : 'vi';
  if (!/^\d{1,12}$/.test(id)) return NextResponse.json({ ok: false, code: 'NOT_FOUND' }, { status: 404 });
  try {
    const payload = await getPayload({ config });
    const product = (await loadPricingProducts(payload, [id], locale)).get(id);
    if (!product) return NextResponse.json({ ok: false, code: 'NOT_FOUND' }, { status: 404 });
    // Không lộ id dòng nội bộ của biến thể.
    const variants = product.variants.map(({ code, size, color, material, price, salePrice, inStock, stock, image }) => ({ code, size, color, material, price, salePrice, inStock, stock, image }));
    return NextResponse.json({ ok: true, product: { ...product, variants } }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('[cart/product] lỗi', err);
    return NextResponse.json({ ok: false, code: 'SERVER_ERROR' }, { status: 500 });
  }
}
