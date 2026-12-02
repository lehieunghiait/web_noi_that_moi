import type { Metadata } from 'next';
import CmsPage, { cmsPageMetadata } from '@/components/CmsPage';
import { slug as toSlug } from '@/data/site';
import { asLocale } from '@/lib/i18n/config';

// Trang tĩnh khác từ collection "pages" ở đường dẫn /<slug> (khớp đường dẫn xem trước của admin).
// Các route tĩnh (phong-khach, lien-he...) luôn được ưu tiên hơn route này.
export const revalidate = 60;
// Mảng rỗng = không build sẵn lúc deploy, nhưng mỗi đường dẫn được render lần đầu rồi CACHE (ISR)
// thay vì render lại + truy vấn DB ở MỌI lượt xem (thiếu hàm này Next coi route là dynamic).
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ lang: string; slug: string }> };

const key = (slug: string) => toSlug(decodeURIComponent(slug));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  return cmsPageMetadata({ slugsKey: key(slug) }, `/${slug}`, asLocale(lang));
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  return <CmsPage page={{ slugsKey: key(slug) }} locale={asLocale(lang)} />;
}
