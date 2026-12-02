'use client';
import Link from '@/components/i18n/Link';
import Icon from '@/components/Icon';
import { useT } from '@/components/i18n/LocaleProvider';
import { useIdList, wishlistStore } from './store';

/** Icon trái tim trên Header + badge số lượng (đồng bộ giữa các tab). */
export function WishlistButton() {
  const t = useT().header;
  const [list] = useIdList(wishlistStore);
  const n = list.length;
  return (
    <Link href="/yeu-thich" className="icon-btn cart-btn wish-btn" aria-label={t.wishlistAria(n)}>
      <Icon name="heart" size={20} stroke={1.6} />
      {n > 0 && <span className="cart-badge" aria-hidden="true">{n > 99 ? '99+' : n}</span>}
    </Link>
  );
}
