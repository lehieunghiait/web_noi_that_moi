'use client';
import Link from '@/components/i18n/Link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { formatVnd } from '@/lib/cart/i18n';
import Icon from '../Icon';
import CartLineItem from './CartLineItem';
import { useCart } from './CartProvider';

/** Nút giỏ hàng trên Header (badge số lượng) – mở mini-cart. */
export function CartButton() {
  const { count, hydrated, t, openDrawer } = useCart();
  const n = hydrated ? count : 0;
  return (
    <button type="button" className="icon-btn cart-btn" aria-label={t.openCart(n)} aria-haspopup="dialog" onClick={openDrawer}>
      <Icon name="bag" />
      {n > 0 && <span className="cart-badge" aria-hidden="true">{n > 99 ? '99+' : n}</span>}
    </button>
  );
}

/** Mini-cart dạng drawer bên phải. */
export default function MiniCart() {
  const { cart, totals, t, locale, drawerOpen, closeDrawer, hydrated } = useCart();
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Đổi trang → đóng drawer.
  useEffect(() => {
    closeDrawer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
      // Giữ focus trong drawer.
      if (e.key === 'Tab' && panelRef.current) {
        const els = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])');
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;
  const empty = hydrated && cart.lines.length === 0;

  return (
    <div className="mcart-wrap">
      <button className="drawer-backdrop" aria-label={t.close} tabIndex={-1} onClick={closeDrawer} />
      <div ref={panelRef} className="mcart" role="dialog" aria-modal="true" aria-labelledby="mcart-title">
        <div className="mcart-head">
          <h2 id="mcart-title" className="mcart-title">
            {t.cart} {cart.lines.length > 0 && <span className="muted small">({t.items(totals.itemCount)})</span>}
          </h2>
          <button ref={closeRef} type="button" className="icon-btn" aria-label={t.close} onClick={closeDrawer}><Icon name="close" stroke={1.8} /></button>
        </div>

        {empty ? (
          <div className="mcart-empty">
            <span className="cart-empty-icon"><Icon name="bag" size={30} stroke={1.3} /></span>
            <p className="cart-empty-title">{t.emptyTitle}</p>
            <p className="muted small">{t.emptyText}</p>
            <Link href="/san-pham" className="btn btn-wood btn-sm" onClick={closeDrawer}>{t.continueShopping}</Link>
          </div>
        ) : (
          <>
            <ul className="mcart-list" data-lenis-prevent>
              {cart.lines.map((l) => <CartLineItem key={l.key} line={l} compact onNavigate={closeDrawer} />)}
            </ul>
            <div className="mcart-foot">
              <div className="cart-row"><span>{t.subtotal}</span><b className="cart-amount">{formatVnd(totals.subtotal, locale)}</b></div>
              <p className="muted xsmall mcart-note">{t.shippingNote}</p>
              <div className="mcart-actions">
                <Link href="/gio-hang" className="btn btn-ghost btn-sm" onClick={closeDrawer}>{t.viewCart}</Link>
                <Link href="/thanh-toan" className="btn btn-wood btn-sm" onClick={closeDrawer}>{t.checkout}</Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
