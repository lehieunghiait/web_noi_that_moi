import { NextResponse, type NextRequest } from 'next/server';

// Giao diện admin mặc định tiếng Việt.
// Payload chọn ngôn ngữ giao diện theo cookie "payload-lng", nếu chưa có thì theo Accept-Language của trình duyệt
// → máy cài tiếng Anh sẽ ra admin tiếng Anh. Ở đây: chưa có cookie thì đặt sẵn "vi".
// Người dùng đổi sang English trong "Tài khoản" thì Payload ghi đè cookie → lựa chọn được giữ.
const LANG_COOKIE = 'payload-lng';
const DEFAULT_LANG = 'vi';

export function middleware(request: NextRequest) {
  if (request.cookies.has(LANG_COOKIE)) return NextResponse.next();

  // Gắn cookie vào chính request này để lần render đầu tiên đã là tiếng Việt.
  request.cookies.set(LANG_COOKIE, DEFAULT_LANG);
  const response = NextResponse.next({ request: { headers: request.headers } });
  response.cookies.set({ name: LANG_COOKIE, value: DEFAULT_LANG, path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' });
  return response;
}

export const config = {
  matcher: ['/admin', '/admin/:path*'],
};
