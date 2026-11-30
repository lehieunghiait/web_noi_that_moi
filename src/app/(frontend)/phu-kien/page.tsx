import type { Metadata } from 'next';
import { RoomListing } from '@/components/CategoryPage';
export const metadata: Metadata = {
  title: 'Phụ kiện Trang trí Đông Dương – Đèn gốm, Tượng gỗ, Gương Quận 2',
  description: 'Đèn gốm, tượng gỗ, gương, gốm sứ, đôn và tranh trang trí phong cách Đông Dương – hoàn thiện góc nhà cùng nội thất gỗ. Showroom 67 Xuân Thủy, Thảo Điền, Quận 2.',
  alternates: { canonical: '/phu-kien' },
  openGraph: { title: "Phụ kiện Trang trí Đông Dương | Linh's Furniture Quận 2", description: 'Đèn gốm, tượng gỗ, gương, gốm sứ và tranh trang trí. Showroom 67 Xuân Thủy, Thảo Điền, Quận 2.' },
};
// ISR 60 giây; draft mode (xem trước) render động.
export const revalidate = 60;

export default function PhuKienPage() {
  return <RoomListing slug="phu-kien" kicker="Góc trang trí" title="Phụ kiện trang trí" />;
}
