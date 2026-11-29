'use client';
import { useMemo, useState } from 'react';
import { STATUS_LABEL, type CardProduct } from '@/lib/product';
import ProductCell from './ProductCard';

type Group = { slug: string; title: string };

const AVAILABILITY = Object.entries(STATUS_LABEL).map(([value, label]) => ({ value, label }));

/** Lưới sản phẩm có chip lọc theo tình trạng (và theo danh mục con nếu có). */
export default function ProductGrid({ items, groups = [], groupLabel = 'Danh mục' }: { items: CardProduct[]; groups?: Group[]; groupLabel?: string }) {
  const [avail, setAvail] = useState<string>('all');
  const [group, setGroup] = useState<string>('all');

  // Chỉ hiện chip có sản phẩm.
  const availChips = useMemo(
    () => AVAILABILITY.map((a) => ({ ...a, count: items.filter((p) => p.availability === a.value).length })).filter((a) => a.count > 0),
    [items],
  );
  const groupChips = useMemo(
    () => groups.map((g) => ({ ...g, count: items.filter((p) => p.cats?.includes(g.slug)).length })).filter((g) => g.count > 0),
    [groups, items],
  );

  const list = items.filter(
    (p) => (avail === 'all' || p.availability === avail) && (group === 'all' || p.cats?.includes(group)),
  );

  return (
    <>
      <div className="plist-filters">
        {groupChips.length > 1 && (
          <div className="chips" role="group" aria-label={groupLabel}>
            <button type="button" className="chip" aria-pressed={group === 'all'} onClick={() => setGroup('all')}>
              Tất cả <span className="chip-n">{items.length}</span>
            </button>
            {groupChips.map((g) => (
              <button key={g.slug} type="button" className="chip" aria-pressed={group === g.slug} onClick={() => setGroup(g.slug)}>
                {g.title} <span className="chip-n">{g.count}</span>
              </button>
            ))}
          </div>
        )}
        {availChips.length > 1 && (
          <div className="chips" role="group" aria-label="Lọc theo tình trạng">
            <button type="button" className="chip chip-sm" aria-pressed={avail === 'all'} onClick={() => setAvail('all')}>
              Mọi tình trạng
            </button>
            {availChips.map((a) => (
              <button key={a.value} type="button" className="chip chip-sm" aria-pressed={avail === a.value} onClick={() => setAvail(a.value)}>
                {a.label} <span className="chip-n">{a.count}</span>
              </button>
            ))}
          </div>
        )}
        <p className="muted small plist-count" aria-live="polite">{list.length} sản phẩm</p>
      </div>

      {list.length ? (
        <div className="pgrid">
          {list.map((p, i) => <ProductCell key={p.id} p={p} priority={i < 4} />)}
        </div>
      ) : (
        <p className="plist-empty muted">Chưa có sản phẩm phù hợp. Ghé showroom để xem thêm mẫu đang trưng bày.</p>
      )}
    </>
  );
}
