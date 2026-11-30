import type { Metadata } from 'next';
import { RoomListing } from '@/components/CategoryPage';
export const metadata: Metadata = {
  title: 'Nội thất Phòng Khách Gỗ Tự Nhiên Quận 2',
  description: 'Sofa gỗ, bàn cafe, kệ tivi, ghế đơn phong cách Đông Dương – gỗ tự nhiên có sẵn và đặt làm theo kích thước. Showroom tại Thảo Điền, Quận 2, TP.HCM.',
  alternates: { canonical: '/phong-khach' },
  openGraph: { title: 'Nội thất Phòng Khách Gỗ Tự Nhiên | Linh\'s Furniture Thảo Điền Quận 2', description: 'Sofa gỗ, bàn cafe, kệ tivi phong cách Đông Dương. Showroom 67 Xuân Thủy, Thảo Điền, Quận 2.' },
};
// ISR 60 giây; draft mode (xem trước) render động.
export const revalidate = 60;

export default function PhongKhachPage() {
  return <RoomListing slug="phong-khach" kicker="Không gian" title="Nội thất phòng khách" />;
}
