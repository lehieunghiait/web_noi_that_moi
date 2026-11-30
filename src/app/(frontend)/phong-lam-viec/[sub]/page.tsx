import type { Metadata } from 'next';
import { SubCategoryListing, subCategoryMetadata } from '@/components/CategoryPage';

export const revalidate = 60;
// Mảng rỗng = không build sẵn lúc deploy, nhưng mỗi đường dẫn được render lần đầu rồi CACHE (ISR)
// thay vì render lại + truy vấn DB ở MỌI lượt xem (thiếu hàm này Next coi route là dynamic).
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ sub: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return subCategoryMetadata('phong-lam-viec', (await params).sub);
}

export default async function Page({ params }: Props) {
  return <SubCategoryListing room="phong-lam-viec" sub={(await params).sub} />;
}
