import type { Metadata } from 'next';
import OrderSuccess, { type BankInfo } from '@/components/cart/OrderSuccess';
import { CART_DICT } from '@/lib/cart/i18n';
import { getSiteSettings, str } from '@/lib/cms';
import { asLocale } from '@/lib/i18n/config';
import { localeOf, pageMetadata, type LangProps } from '@/lib/i18n/page';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const locale = await localeOf(params);
  return pageMetadata(locale, '/dat-hang-thanh-cong', { title: CART_DICT[locale].successTitle, noindex: true });
}

type Props = { params: Promise<{ lang: string }>; searchParams: Promise<{ ma?: string }> };

export default async function OrderSuccessPage({ params, searchParams }: Props) {
  const { ma } = await searchParams;
  const locale = asLocale((await params).lang);
  // Mã đơn chỉ để hiển thị lại cho chính khách (dạng LF-YYMMDD-XXXX); chuỗi lạ bị bỏ qua.
  const code = typeof ma === 'string' && /^LF-\d{6}-[A-Z0-9]{4}$/.test(ma) ? ma : '';
  const settings = await getSiteSettings(locale);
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
