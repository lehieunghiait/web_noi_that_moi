'use client';
import Link from '@/components/i18n/Link';
import { formatVnd } from '@/lib/cart/i18n';
import Icon from '../Icon';
import CartLineItem from './CartLineItem';
import { useCart, useCartQuote, type QuoteState } from './CartProvider';

/** Khung tóm tắt tiền (trang giỏ hàng + thanh toán). */
export function CartSummary({ quote, children }: { quote: QuoteState; children?: React.ReactNode }) {
  const { totals, t, locale } = useCart();
  const shown = quote.totals ?? totals;
  return (
    <div className="csum">
      <div className="cart-row"><span>{t.subtotal}</span><span>{formatVnd(shown.subtotal, locale)}</span></div>
      <div className="cart-row"><span>{t.shipping}</span><span className="muted small csum-ship">{t.shippingNote}</span></div>
      <div className="cart-row cart-row-total">
        <span>{t.total}</span>
        <b className="cart-amount">{formatVnd(shown.total, locale)}</b>
      </div>
      {quote.loading && <p className="csum-status muted xsmall" aria-live="polite"><span className="spinner" aria-hidden="true" /> {t.refreshing}</p>}
      {quote.error && (
        <p className="csum-status form-error xsmall" role="alert">
          {t.errors.NETWORK} <button type="button" className="link-btn" onClick={quote.retry}>{t.retry}</button>
        </p>
      )}
      {children}
    </div>
  );
}

export function CartEmpty() {
  const { t } = useCart();
  return (
    <div className="cart-empty">
      <span className="cart-empty-icon"><Icon name="bag" size={36} stroke={1.2} /></span>
      <h2 className="cart-empty-title">{t.emptyTitle}</h2>
      <p className="muted">{t.emptyText}</p>
      <Link href="/san-pham" className="btn btn-wood">{t.continueShopping}</Link>
    </div>
  );
}

export function CartSkeleton() {
  return (
    <div className="cart-layout" aria-busy="true">
      <ul className="cart-list">
        {[0, 1].map((i) => <li key={i} className="cline cline-skel"><span className="skel skel-img" /><span className="skel skel-text" /></li>)}
      </ul>
      <div className="csum"><span className="skel skel-text" /><span className="skel skel-text" /></div>
    </div>
  );
}

/** Trang /gio-hang. */
export default function CartView() {
  const { cart, hydrated, t } = useCart();
  const quote = useCartQuote();

  if (!hydrated) return <CartSkeleton />;
  if (!cart.lines.length) return <CartEmpty />;

  const blocked = cart.lines.some((l) => l.error) || quote.loading || quote.error;
  return (
    <div className="cart-layout">
      <div>
        {quote.changed && <p className="cart-alert small" role="status">{t.priceUpdated}</p>}
        <ul className="cart-list">
          {cart.lines.map((l) => <CartLineItem key={l.key} line={l} />)}
        </ul>
        <Link href="/san-pham" className="link-more small cart-continue">← {t.continueShopping}</Link>
      </div>
      <aside className="cart-aside">
        <CartSummary quote={quote}>
          {blocked ? (
            <button type="button" className="btn btn-wood btn-block" disabled>{t.checkout}</button>
          ) : (
            <Link href="/thanh-toan" className="btn btn-wood btn-block">{t.checkout}</Link>
          )}
          <p className="muted xsmall csum-note">{t.vatNote}</p>
        </CartSummary>
      </aside>
    </div>
  );
}
