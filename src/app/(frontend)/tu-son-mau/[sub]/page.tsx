import type { Metadata } from 'next';
import { SubCategoryListing, subCategoryMetadata } from '@/components/CategoryPage';

export const revalidate = 60;

type Props = { params: Promise<{ sub: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return subCategoryMetadata('tu-son-mau', (await params).sub);
}

export default async function Page({ params }: Props) {
  return <SubCategoryListing room="tu-son-mau" sub={(await params).sub} />;
}
