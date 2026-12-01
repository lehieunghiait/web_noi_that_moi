import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutView from '@/components/cart/CheckoutView';

export const metadata: Metadata = {
  title: 'Thanh toán',
  robots: { index: false, follow: false },
  alternates: { canonical: '/thanh-toan' },
};

export default function CheckoutPage() {
  return (
    <section className="wrap cart-page">
      <nav className="crumbs small" aria-label="Breadcrumb">
        <Link href="/">Trang chủ</Link> / <Link href="/gio-hang">Giỏ hàng</Link> / <span className="muted">Thanh toán</span>
      </nav>
      <h1 className="h2 cart-h1">Thanh toán</h1>
      <CheckoutView />
    </section>
  );
}
