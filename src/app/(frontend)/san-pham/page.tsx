import type { Metadata } from 'next';
import { draftMode } from 'next/headers';
import ProductListing from '@/components/ProductListing';
import { MEGA } from '@/data/site';
import { getAllProductCards } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Sản phẩm Nội thất Gỗ Tự nhiên Đông Dương',
  description: 'Giường, tủ, bàn ăn, bàn cafe, bàn thờ gỗ tự nhiên phong cách Đông Dương – có sẵn tại showroom và nhận đặt làm theo kích thước. 67 Xuân Thủy, Thảo Điền, Quận 2.',
  alternates: { canonical: '/san-pham' },
  openGraph: { title: "Sản phẩm Nội thất Gỗ Đông Dương | Linh's Furniture Quận 2", description: 'Nội thất gỗ tự nhiên có sẵn và đặt làm. Showroom 67 Xuân Thủy, Thảo Điền, Quận 2.' },
};

// ISR 60 giây; draft mode (xem trước) render động.
export const revalidate = 60;

// Chip lọc theo phòng (danh mục gốc).
const ROOMS = MEGA.map((m) => ({ slug: m.href.replace(/^\//, ''), title: m.title }));

export default async function SanPhamPage() {
  const { isEnabled: draft } = await draftMode();
  const { items } = await getAllProductCards(draft);
  return (
    <ProductListing
      kicker="Sản phẩm"
      title="Tất cả sản phẩm"
      intro="Nội thất gỗ tự nhiên phong cách Đông Dương – có sẵn tại showroom Thảo Điền hoặc đặt làm theo kích thước nhà bạn."
      items={items}
      groups={ROOMS}
    />
  );
}
