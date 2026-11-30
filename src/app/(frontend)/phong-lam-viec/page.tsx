import type { Metadata } from 'next';
import { RoomListing } from '@/components/CategoryPage';
export const metadata: Metadata = {
  title: 'Bàn Làm Việc & Kệ Sách Gỗ Tự Nhiên Quận 2',
  description: 'Bàn làm việc, kệ sách, tủ sách gỗ tự nhiên phong cách Đông Dương – đặt làm theo kích thước. Showroom nội thất Thảo Điền, Quận 2, TP.HCM.',
  alternates: { canonical: '/phong-lam-viec' },
  openGraph: { title: 'Bàn Làm Việc Gỗ Tự Nhiên | Linh\'s Furniture Thảo Điền Quận 2', description: 'Bàn làm việc, kệ sách gỗ tự nhiên phong cách Đông Dương. Showroom 67 Xuân Thủy, Thảo Điền, Quận 2.' },
};
// ISR 60 giây; draft mode (xem trước) render động.
export const revalidate = 60;

export default function PhongLamViecPage() {
  return <RoomListing slug="phong-lam-viec" kicker="Không gian" title="Nội thất phòng làm việc" />;
}
