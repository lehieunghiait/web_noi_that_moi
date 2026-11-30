import { NextResponse } from 'next/server';
import { getPayload } from 'payload';
import config from '@payload-config';

export const dynamic = 'force-dynamic';

// Nhận form từ website (đặt lịch xem showroom, tư vấn, báo giá, đặt làm theo yêu cầu):
// lưu thành Lead trong Payload; nếu là đặt lịch showroom thì tạo thêm Lịch hẹn.
const LEAD_TYPES = ['consult', 'quote', 'custom-order', 'showroom-booking'] as const;
type LeadType = (typeof LEAD_TYPES)[number];

const str = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  const phone = String(data?.phone || '').replace(/[\s.\-()]/g, '').replace(/^\+84/, '0');
  if (!data || !/^0\d{9}$/.test(phone)) {
    return NextResponse.json({ ok: false, error: 'Số điện thoại không hợp lệ' }, { status: 400 });
  }

  // Honeypot: bot điền vào ô ẩn "website" → giả vờ thành công.
  if (str(data.website)) return NextResponse.json({ ok: true });

  const type: LeadType = LEAD_TYPES.includes(data.type) ? data.type : 'showroom-booking';
  const name = str(data.name, 200) || 'Khách hàng';
  const product = str(data.product, 300);
  const email = str(data.email, 200);
  const message = str(data.message);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(data.date || '')) ? String(data.date) : '';
  const timeMatch = /^(\d{1,2}):(\d{2})$/.exec(str(data.time, 10));
  const time = timeMatch ? `${timeMatch[1].padStart(2, '0')}:${timeMatch[2]}` : '';
  const validEmail = email && /^\S+@\S+\.\S+$/.test(email) ? email : '';
  const language = data.locale === 'en' ? 'en' : 'vi';
  // Đặt lịch showroom có ngày → tạo thêm lịch hẹn; email thông báo gửi theo lịch hẹn (không gửi trùng cho lead).
  const willBook = type === 'showroom-booking' && Boolean(date);

  try {
    const payload = await getPayload({ config });

    const lead = await payload.create({
      collection: 'leads',
      overrideAccess: true,
      context: willBook ? { suppressLeadEmails: true } : undefined,
      data: {
        type,
        language,
        source: 'website',
        status: 'new',
        name,
        phone,
        ...(validEmail ? { email: validEmail } : {}),
        ...(message ? { message } : {}),
        ...(product ? { productText: product } : {}),
        ...(date ? { preferredDate: new Date(`${date}T00:00:00+07:00`).toISOString() } : {}),
        ...(time ? { preferredTime: time } : {}),
      },
    });

    if (willBook) {
      const scheduledAt = new Date(`${date}T${time || '09:00'}:00+07:00`);
      if (!Number.isNaN(scheduledAt.getTime())) {
        await payload.create({
          collection: 'appointments',
          overrideAccess: true,
          data: {
            lead: lead.id,
            customerName: name,
            phone,
            language,
            ...(validEmail ? { email: validEmail } : {}),
            scheduledAt: scheduledAt.toISOString(),
            ...(product ? { productText: product } : {}),
            status: 'scheduled',
          },
        });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[booking] save failed', err);
    return NextResponse.json({ ok: false, error: 'Không lưu được yêu cầu, vui lòng gọi hotline' }, { status: 500 });
  }
}
