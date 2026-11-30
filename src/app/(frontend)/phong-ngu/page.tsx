import type { Metadata } from 'next';
import { RoomListing } from '@/components/CategoryPage';
export const metadata: Metadata = {
  title: 'Giường Gỗ & Nội thất Phòng Ngủ Đông Dương Quận 2',
  description: 'Giường gỗ tự nhiên, tủ đầu giường, tủ hộc phong cách Đông Dương – có sẵn và đặt làm theo kích thước. Showroom Thảo Điền, Quận 2, TP.HCM.',
  alternates: { canonical: '/phong-ngu' },
  openGraph: { title: 'Giường Gỗ Đông Dương & Nội thất Phòng Ngủ | Linh\'s Furniture Quận 2', description: 'Giường gỗ tự nhiên phong cách Đông Dương, tủ đầu giường. Showroom 67 Xuân Thủy, Thảo Điền, Quận 2.' },
};
// ISR 60 giây; draft mode (xem trước) render động.
export const revalidate = 60;

export default function PhongNguPage() {
  return <RoomListing slug="phong-ngu" kicker="Không gian" title="Nội thất phòng ngủ" />;
}
