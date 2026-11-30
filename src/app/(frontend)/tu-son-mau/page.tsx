import type { Metadata } from 'next';
import { RoomListing } from '@/components/CategoryPage';
export const metadata: Metadata = {
  title: 'Tủ Sơn Màu & Bàn Thờ Gỗ Tự Nhiên Quận 2',
  description: 'Tủ sơn màu, bàn thờ đứng, tủ thờ gỗ tự nhiên – đặt làm theo màu và kích thước yêu cầu. Showroom nội thất gỗ tại 67 Xuân Thủy, Thảo Điền, Quận 2.',
  alternates: { canonical: '/tu-son-mau' },
  openGraph: { title: 'Tủ Sơn Màu & Bàn Thờ Gỗ Tự Nhiên | Linh\'s Furniture Quận 2', description: 'Tủ gỗ sơn màu tùy chỉnh, bàn thờ gỗ tự nhiên. Showroom 67 Xuân Thủy, Thảo Điền, Quận 2.' },
};
// ISR 60 giây; draft mode (xem trước) render động.
export const revalidate = 60;

export default function TuSonMauPage() {
  return <RoomListing slug="tu-son-mau" kicker="Danh mục" kickerClass="gold" title="Tủ sơn màu & bàn thờ" />;
}
