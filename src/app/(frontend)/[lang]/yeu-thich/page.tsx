import type { Metadata } from 'next';
import WishlistView from '@/components/wishlist/WishlistView';
import { getDict } from '@/lib/i18n/dict';
import { localeOf, pageMetadata, type LangProps } from '@/lib/i18n/page';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const locale = await localeOf(params);
  return pageMetadata(locale, '/yeu-thich', { title: getDict(locale).wishlist.title, noindex: true });
}

/** Danh sách yêu thích (/yeu-thich, EN: /en/wishlist): lưu ở localStorage của trình duyệt. */
export default async function WishlistPage({ params }: LangProps) {
  const t = getDict(await localeOf(params)).wishlist;
  return (
    <section className="wrap section plist" style={{ minHeight: '60vh' }}>
      <p className="kicker accent">{t.kicker}</p>
      <h1 className="h2">{t.title}</h1>
      <p className="muted plist-intro">{t.intro}</p>
      <WishlistView />
    </section>
  );
}
