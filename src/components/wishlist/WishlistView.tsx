'use client';
import { useEffect, useState } from 'react';
import Link from '@/components/i18n/Link';
import { useT } from '@/components/i18n/LocaleProvider';
import ProductCell from '@/components/ProductCard';
import { pruneIds } from '@/lib/saved/list';
import { useIdList, wishlistStore } from './store';
import { useCards } from './useCards';

/** Trang yêu thích: thẻ sản phẩm (có nút Thêm vào giỏ ngay trên thẻ), bỏ sản phẩm ngừng bán. */
export default function WishlistView() {
  const t = useT();
  const w = t.wishlist;
  const [ids, update] = useIdList(wishlistStore);
  const [hydrated, setHydrated] = useState(false);
  const [pruned, setPruned] = useState(false);
  useEffect(() => setHydrated(true), []);
  const { items, status, ready } = useCards(ids, (alive) => {
    update((prev) => pruneIds(prev, alive));
    setPruned(true);
  });

  const soldOutCount = items.filter((p) => p.soldOut).length;

  if (!hydrated || (ids.length > 0 && !ready && status !== 'error')) {
    return (
      <div className="pgrid" aria-busy="true">
        {Array.from({ length: Math.min(Math.max(ids.length, 4), 8) }, (_, i) => <div key={i} className="pcell card pcell-skeleton" aria-hidden="true" />)}
        <span className="sr-only" role="status">{t.common.loading}</span>
      </div>
    );
  }
  if (status === 'error' && !items.length) {
    return (
      <div className="pb-state" role="alert">
        <p>{t.filters.error}</p>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.location.reload()}>{t.common.retry}</button>
      </div>
    );
  }
  if (!ids.length) {
    return (
      <div className="pb-empty">
        <p className="pb-empty-title">{w.emptyTitle}</p>
        <p className="muted">{w.emptyText}</p>
        <Link href="/san-pham" className="btn btn-wood">{w.browse}</Link>
      </div>
    );
  }
  return (
    <>
      <div className="pb-bar">
        <p className="muted small" aria-live="polite">{t.filters.count(items.length)}</p>
        <button type="button" className="link-more small" onClick={() => update(() => [])}>{w.clear}</button>
      </div>
      {pruned && <p className="muted small" role="status">{w.unavailable}</p>}
      {soldOutCount > 0 && <p className="muted small" role="status">{w.soldOutCount(soldOutCount)}</p>}
      <div className="pgrid">
        {items.map((p, i) => <ProductCell key={p.id} p={p} priority={i < 4} />)}
      </div>
    </>
  );
}
