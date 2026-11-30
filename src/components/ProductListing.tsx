import Link from 'next/link';
import type { CardProduct } from '@/lib/product';
import ProductGrid from './ProductGrid';

/** Khung trang danh sách sản phẩm (tất cả sản phẩm / theo phòng / theo danh mục con). */
export default function ProductListing({
  kicker,
  kickerClass = 'accent',
  title,
  intro,
  items,
  groups,
  crumbs = [],
}: {
  kicker: string;
  kickerClass?: string;
  title: string;
  intro?: string;
  items: CardProduct[];
  groups?: { slug: string; title: string }[];
  crumbs?: { label: string; href: string }[];
}) {
  return (
    <section className="wrap section plist" style={{ minHeight: '60vh' }}>
      {crumbs.length > 0 && (
        <nav className="crumbs small" aria-label="Breadcrumb">
          <Link href="/">Trang chủ</Link>
          {crumbs.map((c) => (
            <span key={c.href}> / <Link href={c.href}>{c.label}</Link></span>
          ))}
        </nav>
      )}
      <p className={`kicker ${kickerClass}`}>{kicker}</p>
      <h1 className="h2">{title}</h1>
      {intro && <p className="muted plist-intro">{intro}</p>}
      {items.length ? (
        <ProductGrid items={items} groups={groups} />
      ) : (
        <p className="muted" style={{ marginTop: 12 }}>Danh mục sản phẩm đang được cập nhật. Ghé showroom 67 Xuân Thủy, Thảo Điền, Quận 2 để xem trực tiếp.</p>
      )}
    </section>
  );
}
