// Kiểu dữ liệu dùng chung cho các template React Email.
export type EmailLocale = 'vi' | 'en';

export type Brand = {
  name: string;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  siteUrl: string;
  logoUrl?: string | null;
};

export type InfoRow = { label: string; value: string };
export type LineItem = { name: string; quantity: number; unitPrice: string; lineTotal: string };
export type Cta = { label: string; url: string };

export type BaseEmailProps = {
  locale: EmailLocale;
  brand: Brand;
  /** Dòng xem trước hiển thị ở hộp thư (preheader). */
  preview: string;
  heading: string;
  /** Lời mở đầu, có thể nhiều đoạn (ngăn cách bởi dòng trống). */
  intro?: string | null;
  rows?: InfoRow[];
  cta?: Cta | null;
  footerNote?: string | null;
};

export type StaffNotificationProps = BaseEmailProps & { items?: LineItem[]; totals?: InfoRow[] };

export type OrderConfirmationProps = BaseEmailProps & {
  items: LineItem[];
  totals: InfoRow[];
  /** Hướng dẫn chuyển khoản (nếu đơn chọn chuyển khoản). */
  payment?: { title: string; rows: InfoRow[]; note?: string | null } | null;
};

export type CustomerNotificationProps = BaseEmailProps;
