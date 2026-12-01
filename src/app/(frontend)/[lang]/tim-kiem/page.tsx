import type { Metadata } from 'next';
import { Suspense } from 'react';
import ProductBrowser from '@/components/catalog/ProductBrowser';
import SearchHeading from '@/components/search/SearchHeading';
import { getFacets } from '@/lib/catalog/search';
import { getDict } from '@/lib/i18n/dict';
import { localeOf, pageMetadata, type LangProps } from '@/lib/i18n/page';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const locale = await localeOf(params);
  return pageMetadata(locale, '/tim-kiem', { title: getDict(locale).search.pageTitle, noindex: true });
}

export const revalidate = 60;

/** Trang kết quả tìm kiếm (/tim-kiem?q=…, EN: /en/search?q=…): dùng chung bộ lọc với trang sản phẩm. */
export default async function SearchPage({ params }: LangProps) {
  const locale = await localeOf(params);
  const facets = await getFacets(undefined, locale);
  return (
    <section className="wrap section plist" style={{ minHeight: '60vh' }}>
      <Suspense fallback={<h1 className="h2">{getDict(locale).search.pageTitle}</h1>}>
        <SearchHeading />
        <ProductBrowser facets={facets} initial={null} />
      </Suspense>
    </section>
  );
}
