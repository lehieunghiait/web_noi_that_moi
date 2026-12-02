'use client';
import Icon from '@/components/Icon';
import { useT } from '@/components/i18n/LocaleProvider';
import { toggleId } from '@/lib/saved/list';
import { WISHLIST_MAX, useIdList, wishlistStore } from './store';

/** Nút trái tim (thẻ sản phẩm, trang chi tiết). aria-pressed cho trình đọc màn hình. */
export default function WishlistHeart({ id, name, className = '' }: { id: string; name: string; className?: string }) {
  const t = useT().product;
  const [list, update] = useIdList(wishlistStore);
  const on = list.includes(id);
  return (
    <button
      type="button"
      className={`icon-btn sm heart${on ? ' is-on' : ''} ${className}`}
      aria-pressed={on}
      aria-label={on ? t.unsave(name) : t.save(name)}
      title={on ? t.unsave(name) : t.save(name)}
      onClick={() => update((prev) => toggleId(prev, id, WISHLIST_MAX))}
    >
      <Icon name="heart" size={18} stroke={1.5} />
    </button>
  );
}
