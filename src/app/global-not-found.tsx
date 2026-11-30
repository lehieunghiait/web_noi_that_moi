// Trang 404 cho mọi URL không khớp route nào. Cần vì app có 2 root layout
// ((frontend) và (payload)); thiếu file này Next dev có thể làm hỏng cache .next
// và báo "missing required error components".
import type { Metadata } from 'next';
import Link from 'next/link';
import { Be_Vietnam_Pro, Playfair_Display } from 'next/font/google';
import './(frontend)/globals.css';

const display = Playfair_Display({ subsets: ['latin', 'vietnamese'], weight: ['500', '600'], variable: '--font-display', display: 'swap' });
const body = Be_Vietnam_Pro({ subsets: ['latin', 'vietnamese'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = { title: "Không tìm thấy trang | Linh's Furniture", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="vi" className={`${display.variable} ${body.variable}`}>
      <body>
        <main id="main">
          <section className="wrap notfound">
            <h1 className="h2">Trang đang trong quá trình xây dựng</h1>
            <p className="muted">Nội dung sẽ sớm được cập nhật. Bạn có thể quay lại trang chủ hoặc xem bộ sưu tập.</p>
            <div className="actions">
              <Link href="/" className="btn btn-primary btn-square">Về trang chủ</Link>
              <Link href="/#bo-suu-tap" className="btn-text">Xem bộ sưu tập</Link>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
