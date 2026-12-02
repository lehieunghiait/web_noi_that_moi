import type { Metadata } from 'next';
import CmsPage, { cmsPageMetadata } from '@/components/CmsPage';
import { asLocale } from '@/lib/i18n/config';
import { getDict } from '@/lib/i18n/dict';

// Trang chính sách (collection "pages"): /chinh-sach/mua-hang → page slug "mua-hang" / "chinh-sach-mua-hang",
// hoặc trang chính sách có policyType tương ứng (xem getPolicyDoc).
export const revalidate = 60;
// Mảng rỗng = không build sẵn lúc deploy, nhưng mỗi đường dẫn được render lần đầu rồi CACHE (ISR)
// thay vì render lại + truy vấn DB ở MỌI lượt xem (thiếu hàm này Next coi route là dynamic).
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  return cmsPageMetadata({ policy: slug }, `/chinh-sach/${slug}`, asLocale(lang));
}

export default async function PolicyPage({ params }: Props) {
  const { lang, slug } = await params;
  const locale = asLocale(lang);
  return <CmsPage page={{ policy: slug }} locale={locale} crumb={{ label: getDict(locale).page.policy, href: '/chinh-sach' }} />;
}
