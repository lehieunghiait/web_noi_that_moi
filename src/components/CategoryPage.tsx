// Server components: trang danh mục (phòng) và danh mục con, sản phẩm lọc qua Payload (xem ProductListing).
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MEGA, slug as toSlug } from '@/data/site';
import { getCategoryBySlug } from '@/lib/catalog';
import type { Locale } from '@/lib/i18n/config';
import { getDict } from '@/lib/i18n/dict';
import { pageMetadata } from '@/lib/i18n/page';
import { ROOMS, type RoomSlug } from '@/lib/i18n/rooms';
import ProductListing from './ProductListing';

export function roomMetadata(slug: RoomSlug, locale: Locale): Metadata {
  const r = ROOMS[slug][locale];
  return pageMetadata(locale, `/${slug}`, { title: r.metaTitle, description: r.description, ogTitle: r.ogTitle, ogDescription: r.ogDescription });
}

/** Trang phòng: sản phẩm thuộc danh mục `slug` và các danh mục con; bộ lọc danh mục = danh mục con. */
export async function RoomListing({ slug, locale }: { slug: RoomSlug; locale: Locale }) {
  const r = ROOMS[slug][locale];
  const cat = await getCategoryBySlug([slug], locale);
  return <ProductListing locale={locale} kicker={r.kicker} kickerClass={r.kickerClass} title={r.title} intro={cat?.category.description} scope={slug} />;
}

/** Danh mục con có thể mang slug "x" hoặc "<phòng>-x" (seed thêm tiền tố khi trùng). */
async function findSub(room: string, sub: string, locale: Locale) {
  const sl = toSlug(decodeURIComponent(sub));
  const found = await getCategoryBySlug([sl, `${room}-${sl}`], locale);
  if (!found || found.parent?.slug !== room) return null;
  return found;
}

const roomTitle = (room: string, locale: Locale) => ROOMS[room as RoomSlug]?.[locale].title ?? MEGA.find((m) => m.href === `/${room}`)?.title;

export async function subCategoryMetadata(room: string, sub: string, locale: Locale): Promise<Metadata> {
  const found = await findSub(room, sub, locale);
  if (!found) return {};
  const { category } = found;
  const title = (category.seo?.title as string) || `${category.title} – ${found.parent?.title ?? roomTitle(room, locale) ?? ''}`.replace(/ – $/, '');
  const description = (category.seo?.description as string) || category.description || getDict(locale).listing.subMetaFallback(category.title);
  return pageMetadata(locale, `/${room}/${sub}`, { title, description, ...(category.image ? { images: [category.image] } : {}) });
}

export async function SubCategoryListing({ room, sub, locale }: { room: string; sub: string; locale: Locale }) {
  const found = await findSub(room, sub, locale);
  if (!found) notFound();
  const parentTitle = found.parent?.title ?? roomTitle(room, locale) ?? room;
  return (
    <ProductListing
      locale={locale}
      kicker={parentTitle}
      title={found.category.title}
      intro={found.category.description}
      scope={found.category.slug}
      crumbs={[{ label: parentTitle, href: `/${room}` }]}
    />
  );
}
