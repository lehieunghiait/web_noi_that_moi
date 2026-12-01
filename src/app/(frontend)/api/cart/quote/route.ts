import { NextResponse } from 'next/server';
import { getPayload } from 'payload';
import config from '@payload-config';
import { quoteSchema } from '@/lib/checkout/schema';
import { createRateLimiter, clientIp } from '@/lib/checkout/rateLimit';
import { quoteCart } from '@/lib/checkout/server';

export const dynamic = 'force-dynamic';

const limiter = createRateLimiter({ limit: 60, windowMs: 60_000 });

/** Báo giá giỏ hàng: giá, tên, ảnh, tồn kho hiện tại của từng dòng (giỏ & trang thanh toán gọi để làm mới). */
export async function POST(request: Request) {
  if (!limiter.hit(clientIp(request.headers)).ok) return NextResponse.json({ ok: false, code: 'RATE_LIMITED' }, { status: 429 });
  const body = await request.json().catch(() => null);
  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, code: 'VALIDATION' }, { status: 400 });
  try {
    const payload = await getPayload({ config });
    const quote = await quoteCart(payload, parsed.data.lines, parsed.data.locale);
    return NextResponse.json({ ok: true, ...quote }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('[cart/quote] lỗi', err);
    return NextResponse.json({ ok: false, code: 'SERVER_ERROR' }, { status: 500 });
  }
}
