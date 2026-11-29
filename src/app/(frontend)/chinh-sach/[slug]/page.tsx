import type { Metadata } from 'next';
import CmsPage, { cmsPageMetadata } from '@/components/CmsPage';

// Trang chính sách (collection "pages"): /chinh-sach/mua-hang → page slug "mua-hang" / "chinh-sach-mua-hang",
// hoặc trang chính sách có policyType tương ứng (xem getPolicyDoc).
export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return cmsPageMetadata({ policy: slug }, `/chinh-sach/${slug}`);
}

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  return <CmsPage page={{ policy: slug }} crumb={{ label: 'Chính sách', href: '/chinh-sach' }} />;
}
