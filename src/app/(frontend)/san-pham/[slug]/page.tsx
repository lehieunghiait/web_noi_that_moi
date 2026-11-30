import type { Metadata } from 'next';
import Link from 'next/link';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import ProductCell from '@/components/ProductCard';
import ProductDetail from '@/components/ProductDetail';
import RichText from '@/components/RichText';
import { getProductPage } from '@/lib/catalog';
import { getSiteData } from '@/lib/cms';
import { productJsonLd } from '@/lib/jsonld';

// ISR 60 giây; draft mode (xem trước từ admin) render động mỗi request.
export const revalidate = 60;
// Mảng rỗng = không build sẵn lúc deploy, nhưng mỗi đường dẫn được render lần đầu rồi CACHE (ISR)
// thay vì render lại + truy vấn DB ở MỌI lượt xem (thiếu hàm này Next coi route là dynamic).
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { isEnabled: draft } = await draftMode();
  const data = await getProductPage(slug, draft);
  if (!data) return { title: 'Không tìm thấy sản phẩm' };
  const { view, seo } = data;
  const title = seo.title || `${view.name} ${view.code}`.trim();
  const description =
    seo.description ||
    view.shortDescription ||
    `${view.name} (mã ${view.code})${view.material ? ` – ${view.material}` : ''}. ${view.status} tại showroom Linh's Furniture, 67 Xuân Thủy, Thảo Điền, Quận 2.`;
  return {
    title,
    description,
    alternates: { canonical: `/san-pham/${slug}` },
    openGraph: { title, description, ...(seo.image ? { images: [seo.image] } : {}) },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const { isEnabled: draft } = await draftMode();
  const [data, { site }] = await Promise.all([getProductPage(slug, draft), getSiteData()]);
  if (!data) notFound();
  const { view, specs, description, related, crumb } = data;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(view, site, description ? undefined : view.shortDescription)) }} />
      <div className="wrap pd-wrap">
        <nav className="crumbs small" aria-label="Breadcrumb">
          <Link href="/">Trang chủ</Link> / <Link href="/san-pham">Sản phẩm</Link>
          {crumb && <> / <Link href={crumb.href}>{crumb.label}</Link></>}
          <span className="muted"> / {view.name}</span>
        </nav>

        <ProductDetail p={view} site={{ zalo: site.zalo, phone: site.phone, phoneDisplay: site.phoneDisplay }} />

        {(specs.length > 0 || description) && (
          <section className="pd-details">
            {specs.length > 0 && (
              <div className="pd-specs">
                <h2 className="pd-h">Thông số</h2>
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
                <h2 className="pd-h">Mô tả</h2>
                <RichText data={description} />
              </div>
            )}
          </section>
        )}
      </div>

      {related.length > 0 && (
        <section className="wrap section">
          <div className="section-head split">
            <h2 className="h2">Sản phẩm liên quan</h2>
            <Link href={crumb?.href || '/san-pham'} className="link-more">Xem thêm</Link>
          </div>
          <div className="pgrid">
            {related.map((p) => <ProductCell key={p.id} p={p} />)}
          </div>
        </section>
      )}
    </>
  );
}
