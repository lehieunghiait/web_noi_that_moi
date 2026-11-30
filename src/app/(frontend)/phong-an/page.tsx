import type { Metadata } from 'next';
import { RoomListing } from '@/components/CategoryPage';
export const metadata: Metadata = {
  title: 'Bàn Ăn & Nội thất Phòng Ăn Gỗ Tự Nhiên Quận 2',
  description: 'Bàn ăn, ghế ăn, tủ chén gỗ tự nhiên phong cách Đông Dương – có sẵn và đặt làm. Showroom nội thất gỗ tại Thảo Điền, Quận 2, TP.HCM.',
  alternates: { canonical: '/phong-an' },
  openGraph: { title: 'Bàn Ăn & Nội thất Phòng Ăn Gỗ Tự Nhiên | Linh\'s Furniture Quận 2', description: 'Bàn ăn gỗ tự nhiên, ghế ăn, tủ chén phong cách Đông Dương. Showroom 67 Xuân Thủy, Thảo Điền, Quận 2.' },
};
// ISR 60 giây; draft mode (xem trước) render động.
export const revalidate = 60;

export default function PhongAnPage() {
  return <RoomListing slug="phong-an" kicker="Không gian" title="Nội thất phòng ăn" />;
}
