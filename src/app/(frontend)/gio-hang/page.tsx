import type { Metadata } from 'next';
import Link from 'next/link';
import CartView from '@/components/cart/CartView';

export const metadata: Metadata = {
  title: 'Giỏ hàng',
  robots: { index: false, follow: false },
  alternates: { canonical: '/gio-hang' },
};

export default function CartPage() {
  return (
    <section className="wrap cart-page">
      <nav className="crumbs small" aria-label="Breadcrumb">
        <Link href="/">Trang chủ</Link> / <span className="muted">Giỏ hàng</span>
      </nav>
      <h1 className="h2 cart-h1">Giỏ hàng</h1>
      <CartView />
    </section>
  );
}
