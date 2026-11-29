// Server components: trang danh mục (phòng) và danh mục con, lấy sản phẩm từ CMS.
import type { Metadata } from 'next';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import { MEGA, slug as toSlug } from '@/data/site';
import { getCategoryBySlug, getProductCardsByCategory } from '@/lib/catalog';
import ProductListing from './ProductListing';

const roomTitle = (room: string) => MEGA.find((m) => m.href === `/${room}`)?.title;

/** Trang phòng: sản phẩm thuộc danh mục `slug` và các danh mục con; chip lọc theo danh mục con. */
export async function RoomListing({ slug, kicker, kickerClass, title, intro }: { slug: string; kicker: string; kickerClass?: string; title: string; intro?: string }) {
  const { isEnabled: draft } = await draftMode();
  const [items, cat] = await Promise.all([getProductCardsByCategory(slug, draft), getCategoryBySlug([slug])]);
  const groups = cat?.children.map((c) => ({ slug: c.slug, title: c.title })) ?? [];
  return <ProductListing kicker={kicker} kickerClass={kickerClass} title={title} intro={intro ?? cat?.category.description} items={items} groups={groups} />;
}

/** Danh mục con có thể mang slug "x" hoặc "<phòng>-x" (seed thêm tiền tố khi trùng). */
async function findSub(room: string, sub: string) {
  const sl = toSlug(decodeURIComponent(sub));
  const found = await getCategoryBySlug([sl, `${room}-${sl}`]);
  if (!found || found.parent?.slug !== room) return null;
  return found;
}

export async function subCategoryMetadata(room: string, sub: string): Promise<Metadata> {
  const found = await findSub(room, sub);
  if (!found) return {};
  const { category } = found;
  const title = (category.seo?.title as string) || `${category.title} – ${roomTitle(room) ?? ''}`.replace(/ – $/, '');
  const description = (category.seo?.description as string) || category.description || `${category.title} gỗ tự nhiên phong cách Đông Dương – có sẵn và đặt làm tại showroom Thảo Điền, Quận 2.`;
  return { title, description, alternates: { canonical: `/${room}/${sub}` }, openGraph: { title, description, ...(category.image ? { images: [category.image] } : {}) } };
}

export async function SubCategoryListing({ room, sub }: { room: string; sub: string }) {
  const found = await findSub(room, sub);
  if (!found) notFound();
  const { isEnabled: draft } = await draftMode();
  const items = await getProductCardsByCategory(found.category.slug, draft);
  const parentTitle = found.parent?.title ?? roomTitle(room) ?? room;
  return (
    <ProductListing
      kicker={parentTitle}
      title={found.category.title}
      intro={found.category.description}
      items={items}
      groups={found.children.map((c) => ({ slug: c.slug, title: c.title }))}
      crumbs={[{ label: parentTitle, href: `/${room}` }]}
    />
  );
}
