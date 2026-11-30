import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';

// Bật chế độ xem trước bản nháp từ admin: /api/preview?secret=...&path=/san-pham/abc
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const secret = searchParams.get('secret');
  const path = searchParams.get('path') || '/';
  if (!process.env.PAYLOAD_PREVIEW_SECRET || secret !== process.env.PAYLOAD_PREVIEW_SECRET) {
    return new Response('Invalid preview secret', { status: 401 });
  }
  if (!path.startsWith('/') || path.startsWith('//')) return new Response('Invalid path', { status: 400 });
  (await draftMode()).enable();
  redirect(path);
}
