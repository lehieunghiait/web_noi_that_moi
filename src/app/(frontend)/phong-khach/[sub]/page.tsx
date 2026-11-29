import type { Metadata } from 'next';
import { SubCategoryListing, subCategoryMetadata } from '@/components/CategoryPage';

export const revalidate = 60;

type Props = { params: Promise<{ sub: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return subCategoryMetadata('phong-khach', (await params).sub);
}

export default async function Page({ params }: Props) {
  return <SubCategoryListing room="phong-khach" sub={(await params).sub} />;
}
