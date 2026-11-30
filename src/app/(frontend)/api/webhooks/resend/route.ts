import { NextResponse } from 'next/server';
import { getPayload } from 'payload';
import { Webhook } from 'svix';
import config from '@payload-config';
import { emailEnv } from '@/payload/email/env';
import { applyResendEvent, type ResendWebhookEvent } from '@/payload/email/webhook';

export const dynamic = 'force-dynamic';

// Webhook Resend: cập nhật trạng thái email (delivered / opened / clicked / bounced / complained...).
// Cấu hình trên Resend → Webhooks → URL: https://<domain>/api/webhooks/resend, copy "Signing secret" vào RESEND_WEBHOOK_SECRET.
export async function POST(req: Request) {
  const body = await req.text();
  const webhookId = req.headers.get('svix-id') ?? '';
  let evt: ResendWebhookEvent;

  const secret = emailEnv.webhookSecret;
  if (secret) {
    try {
      // svix 2.x: verify() ném lỗi nếu chữ ký sai / quá hạn, không trả về nội dung.
      new Webhook(secret).verify(body, {
        'svix-id': webhookId,
        'svix-timestamp': req.headers.get('svix-timestamp') ?? '',
        'svix-signature': req.headers.get('svix-signature') ?? '',
      });
    } catch {
      return NextResponse.json({ ok: false, error: 'Chữ ký webhook không hợp lệ' }, { status: 401 });
    }
  } else if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ ok: false, error: 'Chưa cấu hình RESEND_WEBHOOK_SECRET' }, { status: 500 });
  }
  // Không có secret (chỉ dev local): cho phép gửi thử bằng curl không cần chữ ký.

  try {
    evt = JSON.parse(body) as ResendWebhookEvent;
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON không hợp lệ' }, { status: 400 });
  }

  try {
    const payload = await getPayload({ config });
    const result = await applyResendEvent(payload, evt, webhookId);
    if (result === 'not_found') {
      // Email vừa gửi có thể chưa kịp lưu messageId → trả lỗi để Resend gửi lại sau.
      // Email cũ không có trong hệ thống (vd. gửi từ app khác) thì bỏ qua.
      const ageMs = Date.now() - new Date(evt.created_at ?? Date.now()).getTime();
      if (ageMs < 10 * 60 * 1000) return NextResponse.json({ ok: false, result }, { status: 404 });
    }
    return NextResponse.json({ ok: true, result });
  } catch (err) {
    console.error('[webhook:resend] lỗi xử lý', err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
