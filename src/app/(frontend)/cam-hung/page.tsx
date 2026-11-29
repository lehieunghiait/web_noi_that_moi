import type { Metadata } from 'next';
import Link from 'next/link';
import { draftMode } from 'next/headers';
import PostGrid from '@/components/PostGrid';
import { getPostCards } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Cảm hứng Nội thất Gỗ Đông Dương | Linh\'s Furniture',
  description:
    'Góc nhìn về cách bố trí, phối màu và chọn đồ gỗ cho căn nhà của bạn – từ phòng ngủ Đông Dương đến góc làm việc tại nhà, do đội ngũ Linh\'s Furniture tuyển chọn.',
  alternates: { canonical: '/cam-hung' },
  openGraph: {
    title: 'Cảm hứng Nội thất Gỗ Đông Dương | Linh\'s Furniture',
    description:
      'Bài viết về bố trí căn hộ, phối đồ gỗ, lựa màu tủ sơn và nhận biết phong cách Đông Dương thật sự.',
  },
};

// ISR 60 giây; draft mode (xem trước) render động.
export const revalidate = 60;

export default async function CamHungPage() {
  const { isEnabled: draft } = await draftMode();
  const { items } = await getPostCards(draft);
  return (
    <>
      {/* ── Page header ── */}
      <header className="ch-header wrap">
        <p className="kicker">Cảm hứng</p>
        <h1 className="display" style={{ marginBottom: 0 }}>
          Không gian sống
        </h1>
        <p className="lead ch-lead">
          Góc nhìn về cách bố trí, phối màu và chọn đồ gỗ cho căn nhà của bạn.
        </p>
      </header>

      {/* ── Tabs + articles grid ── */}
      <div className="ch-list">
        <PostGrid posts={items} />
      </div>

      {/* ── CTA ── */}
      <section className="ch-cta-band band section-band" aria-label="Liên hệ tư vấn">
        <div className="wrap center-text">
          <h2 className="h2 ch-cta-heading">
            Có câu hỏi về nội thất cho căn nhà của bạn?
          </h2>
          <div className="ch-cta-actions">
            <Link href="/lien-he" className="btn btn-primary btn-square">
              Ghé showroom tư vấn
            </Link>
            <Link href="/san-pham" className="btn-text">
              Xem sản phẩm
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
