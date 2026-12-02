import type { Metadata } from 'next';
import Link from '@/components/i18n/Link';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import ProductCell from '@/components/ProductCard';
import ProductDetail from '@/components/ProductDetail';
import RecentlyViewed from '@/components/recent/RecentlyViewed';
import RichText from '@/components/RichText';
import { getProductPage } from '@/lib/catalog';
import { getSiteData } from '@/lib/cms';
import { asLocale } from '@/lib/i18n/config';
import { getDict, statusText } from '@/lib/i18n/dict';
import { pageMetadata } from '@/lib/i18n/page';
import { productJsonLd } from '@/lib/jsonld';

// ISR 60 giây; draft mode (xem trước từ admin) render động mỗi request.
export const revalidate = 60;
// Mảng rỗng = không build sẵn lúc deploy, nhưng mỗi đường dẫn được render lần đầu rồi CACHE (ISR)
// thay vì render lại + truy vấn DB ở MỌI lượt xem (thiếu hàm này Next coi route là dynamic).
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = asLocale(lang);
  const t = getDict(locale);
  const { isEnabled: draft } = await draftMode();
  const data = await getProductPage(slug, draft, locale);
  if (!data) return { title: t.product.notFound, robots: { index: false } };
  const { view, seo } = data;
  const title = seo.title || `${view.name} ${view.code}`.trim();
  const description = seo.description || view.shortDescription || t.product.metaFallback(view.name, view.code, view.material, statusText(view.status, locale));
  return pageMetadata(locale, `/san-pham/${slug}`, { title, description, ...(seo.image ? { images: [seo.image] } : {}) });
}

const fmtDims = (d?: (number | undefined)[]) => (d && d.some((x) => x !== undefined) ? `${d.map((x) => (x === undefined ? '–' : x)).join(' × ')} cm` : null);

export default async function ProductPage({ params }: Props) {
  const { lang, slug } = await params;
  const locale = asLocale(lang);
  const t = getDict(locale);
  const { isEnabled: draft } = await draftMode();
  const [data, { site }] = await Promise.all([getProductPage(slug, draft, locale), getSiteData(locale)]);
  if (!data) notFound();
  const { view, description, related, crumb } = data;
  const dims = fmtDims(data.dimensions);
  // Kích thước có cấu trúc hiện thêm trong bảng thông số khi admin chưa ghi dòng "Kích thước" tương ứng.
  const specs = dims && !data.specs.some((r) => /kích thước|size|dimension/i.test(r.label)) ? [{ label: t.product.dimensions, value: dims }, ...data.specs] : data.specs;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(view, site, description ? undefined : view.shortDescription, locale)) }} />
      <div className="wrap pd-wrap">
        <nav className="crumbs small" aria-label={t.common.breadcrumb}>
          <Link href="/">{t.common.home}</Link> / <Link href="/san-pham">{t.common.products}</Link>
          {crumb && <> / <Link href={crumb.href}>{crumb.label}</Link></>}
          <span className="muted"> / {view.name}</span>
        </nav>

        <ProductDetail p={view} site={{ zalo: site.zalo, phone: site.phone, phoneDisplay: site.phoneDisplay }} />

        {(specs.length > 0 || description) && (
          <section className="pd-details">
            {specs.length > 0 && (
              <div className="pd-specs">
                <h2 className="pd-h">{t.product.specs}</h2>
                <table>
                  <tbody>
                    {specs.map((r, i) => (
                      <tr key={`${r.label}-${i}`}>
                        <th scope="row">{r.label}</th>
                        <td>{r.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {description && (
              <div className="pd-desc">
                <h2 className="pd-h">{t.product.description}</h2>
                <RichText data={description} />
              </div>
            )}
          </section>
        )}
      </div>

      {related.length > 0 && (
        <section className="wrap section">
          <div className="section-head split">
            <h2 className="h2">{t.product.related}</h2>
            <Link href={crumb?.href || '/san-pham'} className="link-more">{t.common.viewMore}</Link>
          </div>
          <div className="pgrid">
            {related.map((p) => <ProductCell key={p.id} p={p} />)}
          </div>
        </section>
      )}

      <RecentlyViewed currentId={view.id} />
    </>
  );
}
