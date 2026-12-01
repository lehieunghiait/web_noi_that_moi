import type { Metadata } from 'next';
import OrderSuccess, { type BankInfo } from '@/components/cart/OrderSuccess';
import { getSiteSettings, str } from '@/lib/cms';

export const metadata: Metadata = {
  title: 'Đặt hàng thành công',
  robots: { index: false, follow: false },
};

type Props = { searchParams: Promise<{ ma?: string }> };

export default async function OrderSuccessPage({ searchParams }: Props) {
  const { ma } = await searchParams;
  // Mã đơn chỉ để hiển thị lại cho chính khách (dạng LF-YYMMDD-XXXX); chuỗi lạ bị bỏ qua.
  const code = typeof ma === 'string' && /^LF-\d{6}-[A-Z0-9]{4}$/.test(ma) ? ma : '';
  const settings = await getSiteSettings('vi');
  const b = settings?.bankTransfer;
  const bank: BankInfo | null = b
    ? { bankName: str(b.bankName), accountNumber: str(b.accountNumber), accountName: str(b.accountName), transferNote: str(b.transferNote) }
    : null;
  return (
    <section className="wrap cart-page">
      <OrderSuccess code={code} bank={bank} />
    </section>
  );
}
