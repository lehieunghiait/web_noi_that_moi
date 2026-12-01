import type { Metadata, Viewport } from 'next';
import { draftMode } from 'next/headers';
import { Be_Vietnam_Pro, Playfair_Display } from 'next/font/google';
import { BookingProvider } from '@/components/Booking';
import { CartProvider } from '@/components/cart/CartProvider';
import MiniCart from '@/components/cart/MiniCart';
import ContactFab from '@/components/ContactFab';
import CustomCursor from '@/components/CustomCursor';
import DraftBar from '@/components/DraftBar';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import SmoothScroll from '@/components/SmoothScroll';
import { SITE } from '@/data/site';
import { getFooterData, getNavigationData, getSiteData } from '@/lib/cms';
import { storeJsonLd } from '@/lib/jsonld';
import './globals.css';

const display = Playfair_Display({ subsets: ['latin', 'vietnamese'], weight: ['500', '600'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const body = Be_Vietnam_Pro({ subsets: ['latin', 'vietnamese'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Nội thất gỗ Đông Dương Quận 2 | Showroom Thảo Điền | Linh's Furniture", template: "%s | Linh's Furniture" },
  description: 'Showroom nội thất gỗ tự nhiên tại 67 Xuân Thủy, Thảo Điền, Quận 2 TP.HCM. Giường, tủ, bàn ăn, bàn thờ phong cách Đông Dương – có sẵn và đặt làm theo kích thước từ 2016. Mở cửa cả tuần.',
  keywords: ['nội thất quận 2', 'nội thất thảo điền', 'nội thất gỗ tự nhiên', 'nội thất đông dương', 'showroom nội thất quận 2', 'giường gỗ thảo điền', 'tủ gỗ quận 2', 'bàn ăn gỗ tự nhiên', 'nội thất gỗ hcm', "linh's furniture"],
  alternates: { canonical: '/', languages: { vi: '/', en: '/en', 'x-default': '/' } },
  openGraph: { type: 'website', locale: 'vi_VN', siteName: SITE.name, images: ['/images/hero.webp'], title: "Nội thất gỗ Đông Dương – Showroom Thảo Điền Quận 2 | Linh's Furniture", description: 'Giường, tủ, bàn ăn gỗ tự nhiên phong cách Đông Dương. Showroom 67 Xuân Thủy, Thảo Điền, Quận 2. Có sẵn và đặt làm theo yêu cầu.' },
};
export const viewport: Viewport = { themeColor: '#FBF8F3', width: 'device-width', initialScale: 1 };

// ISR: nội dung CMS (thông tin showroom, menu, chân trang) làm mới tối đa mỗi 60 giây.
// Khi bật draft mode, Next tự render động theo từng request.
export const revalidate = 60;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Mỗi fetcher tự bắt lỗi → DB tắt / CMS trống vẫn render bằng dữ liệu mặc định.
  const [{ site, hours, hoursText }, { nav, mega }, footer, draft] = await Promise.all([
    getSiteData(),
    getNavigationData(),
    getFooterData(),
    draftMode().then((d) => d.isEnabled),
  ]);
  const jsonLd = storeJsonLd(site, hours);
  // Chỉ truyền các field cần thiết (dữ liệu thuần, serializable) cho client component.
  const bookingSite = { phoneDisplay: site.phoneDisplay, addressShort: site.addressShort, maps: site.maps };
  const fabSite = { zalo: site.zalo, phone: site.phone, phoneDisplay: site.phoneDisplay };
  return (
    <html lang="vi" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="skip">Bỏ qua menu</a>
        <SmoothScroll>
          <CustomCursor />
          <BookingProvider site={bookingSite} hours={hours}>
            {/* Giỏ hàng: localStorage, đồng bộ giữa các tab. Ngôn ngữ theo locale của site (hiện tại: vi). */}
            <CartProvider locale="vi">
              <Header nav={nav} mega={mega} site={site} hours={hours} />
              <main id="main">{children}</main>
              <Footer site={site} hoursText={hoursText} footer={footer} />
              <ContactFab site={fabSite} />
              <MiniCart />
            </CartProvider>
          </BookingProvider>
        </SmoothScroll>
        {draft && <DraftBar />}
      </body>
    </html>
  );
}
