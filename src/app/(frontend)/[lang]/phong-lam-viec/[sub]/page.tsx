import type { Metadata } from 'next';
import { SubCategoryListing, subCategoryMetadata } from '@/components/CategoryPage';
import { asLocale } from '@/lib/i18n/config';

export const revalidate = 60;
// Mảng rỗng = không build sẵn lúc deploy, nhưng mỗi đường dẫn được render lần đầu rồi CACHE (ISR)
// thay vì render lại + truy vấn DB ở MỌI lượt xem (thiếu hàm này Next coi route là dynamic).
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ lang: string; sub: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, sub } = await params;
  return subCategoryMetadata('phong-lam-viec', sub, asLocale(lang));
}

export default async function Page({ params }: Props) {
  const { lang, sub } = await params;
  return <SubCategoryListing room="phong-lam-viec" sub={sub} locale={asLocale(lang)} />;
}
