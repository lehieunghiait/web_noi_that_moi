import type { Metadata } from 'next';
import { SubCategoryListing, subCategoryMetadata } from '@/components/CategoryPage';

export const revalidate = 60;

type Props = { params: Promise<{ sub: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return subCategoryMetadata('phong-lam-viec', (await params).sub);
}

export default async function Page({ params }: Props) {
  return <SubCategoryListing room="phong-lam-viec" sub={(await params).sub} />;
}
