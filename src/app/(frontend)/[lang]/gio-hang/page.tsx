import type { Metadata } from 'next';
import Link from '@/components/i18n/Link';
import CartView from '@/components/cart/CartView';
import { CART_DICT } from '@/lib/cart/i18n';
import { getDict } from '@/lib/i18n/dict';
import { localeOf, pageMetadata, type LangProps } from '@/lib/i18n/page';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const locale = await localeOf(params);
  return pageMetadata(locale, '/gio-hang', { title: CART_DICT[locale].cart, noindex: true });
}

export default async function CartPage({ params }: LangProps) {
  const locale = await localeOf(params);
  const t = CART_DICT[locale];
  const c = getDict(locale).common;
  return (
    <section className="wrap cart-page">
      <nav className="crumbs small" aria-label={c.breadcrumb}>
        <Link href="/">{c.home}</Link> / <span className="muted">{t.cart}</span>
      </nav>
      <h1 className="h2 cart-h1">{t.cart}</h1>
      <CartView />
    </section>
  );
}
