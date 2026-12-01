import Link from 'next/link';
import type { ProductCard as BaseCard } from '@/data/home';
import { STATUS_TONE, type CardProduct } from '@/lib/product';
import CmsImage, { CameraGlyph } from './CmsImage';
import Icon from './Icon';
import QuickAdd from './cart/QuickAdd';

/** Giá trên thẻ: "Giá từ" + giá bán đậm, giá gốc gạch ngang; không có giá → "Liên hệ". */
export function CardPrice({ p }: { p: CardProduct }) {
  if (!p.price) return <b className="price-contact">Liên hệ</b>;
  return (
    <span className="price">
      {p.priceFrom && <span className="muted xsmall">Giá từ </span>}
      <b>{p.price}</b>
      {p.oldPrice && <s className="price-old muted xsmall">{p.oldPrice}</s>}
    </span>
  );
}

/** Ô sản phẩm trong lưới .pgrid (trang chủ, danh mục, sản phẩm liên quan). */
export default function ProductCell({ p, priority }: { p: CardProduct | BaseCard; priority?: boolean }) {
  return (
    <article className="pcell card">
      <div className="pcell-top">
        <span className={`tag ${STATUS_TONE[p.status] ?? 'tag-jade'}`}>{p.status}</span>
        <button className="icon-btn sm" type="button" aria-label={`Lưu ${p.name} vào yêu thích`}>
          <Icon name="heart" size={18} stroke={1.5} />
        </button>
      </div>
      {p.img ? (
        <Link href={p.href} className="pcell-img" tabIndex={-1} aria-hidden="true">
          <CmsImage src={p.img} alt={p.alt || p.name} sizes="(max-width: 760px) 50vw, (max-width: 1280px) 25vw, 300px" priority={priority} />
        </Link>
      ) : (
        <Link href={p.href} className="pcell-img pcell-img-placeholder" tabIndex={-1} aria-hidden="true">
          <CameraGlyph />
        </Link>
      )}
      <h3 className="pcell-name">
        <Link href={p.href} className="card-title">{p.name}</Link>
      </h3>
      <p className="muted small">{[p.code, p.material].filter(Boolean).join(' · ')}</p>
      <div className="pcell-foot">
        <CardPrice p={p} />
        <Link href={p.href} className="link-more small">Xem chi tiết</Link>
      </div>
      {/* Chỉ sản phẩm từ CMS (id số) và có giá mới mua online được; "Liên hệ" → xem chi tiết / đặt lịch. */}
      {p.price && /^\d+$/.test(p.id) && <QuickAdd productId={p.id} name={p.name} />}
    </article>
  );
}
