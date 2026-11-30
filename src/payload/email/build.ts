import type { PayloadRequest } from 'payload';
import type { Brand, EmailLocale, InfoRow, LineItem } from '../../emails/types';
import { emailEnv } from './env';
import { EVENT_BY_KEY, type EmailEventKey } from './events';
import type { EmailSettingsDoc } from './settings';

const TZ = 'Asia/Ho_Chi_Minh';

export const L = {
  vi: {
    customer: 'Khách hàng',
    phone: 'Số điện thoại',
    email: 'Email',
    address: 'Địa chỉ giao hàng',
    orderNumber: 'Mã đơn',
    payment: 'Thanh toán',
    status: 'Trạng thái',
    assignee: 'Người phụ trách',
    shipping: 'Phí vận chuyển',
    discount: 'Giảm giá',
    total: 'Tổng cộng',
    type: 'Loại yêu cầu',
    message: 'Lời nhắn',
    product: 'Sản phẩm quan tâm',
    preferred: 'Thời gian mong muốn',
    source: 'Nguồn',
    time: 'Thời gian hẹn',
    place: 'Địa điểm',
    note: 'Ghi chú',
    openAdmin: 'Mở trong trang quản trị',
    bankTitle: 'Thông tin chuyển khoản',
    bank: 'Ngân hàng',
    account: 'Số tài khoản',
    accountName: 'Chủ tài khoản',
    directions: 'Xem đường đi',
    footer: 'Email này được gửi tự động, vui lòng liên hệ hotline nếu cần hỗ trợ.',
    entity: { orders: 'đơn hàng', leads: 'khách hàng tiềm năng', appointments: 'lịch hẹn' },
  },
  en: {
    customer: 'Customer',
    phone: 'Phone',
    email: 'Email',
    address: 'Shipping address',
    orderNumber: 'Order number',
    payment: 'Payment',
    status: 'Status',
    assignee: 'Assigned to',
    shipping: 'Shipping',
    discount: 'Discount',
    total: 'Total',
    type: 'Request type',
    message: 'Message',
    product: 'Product of interest',
    preferred: 'Preferred time',
    source: 'Source',
    time: 'Appointment time',
    place: 'Location',
    note: 'Note',
    openAdmin: 'Open in admin',
    bankTitle: 'Bank transfer details',
    bank: 'Bank',
    account: 'Account number',
    accountName: 'Account name',
    directions: 'Get directions',
    footer: 'This is an automated email. Please call our hotline if you need help.',
    entity: { orders: 'order', leads: 'lead', appointments: 'appointment' },
  },
} as const;

export const ORDER_STATUS = {
  vi: { new: 'Mới', processing: 'Đang xử lý', delivering: 'Đang giao', completed: 'Hoàn thành', cancelled: 'Đã huỷ' },
  en: { new: 'New', processing: 'Processing', delivering: 'Out for delivery', completed: 'Completed', cancelled: 'Cancelled' },
} as Record<EmailLocale, Record<string, string>>;

export const APPOINTMENT_STATUS = {
  vi: { scheduled: 'Đã đặt', confirmed: 'Đã xác nhận', visited: 'Đã đến', 'no-show': 'Không đến', cancelled: 'Đã huỷ' },
  en: { scheduled: 'Booked', confirmed: 'Confirmed', visited: 'Visited', 'no-show': 'No-show', cancelled: 'Cancelled' },
} as Record<EmailLocale, Record<string, string>>;

export const LEAD_TYPE = {
  vi: { consult: 'tư vấn', quote: 'báo giá', 'custom-order': 'đặt làm theo yêu cầu', 'showroom-booking': 'đặt lịch xem showroom' },
  en: { consult: 'consultation', quote: 'quote', 'custom-order': 'custom order', 'showroom-booking': 'showroom booking' },
} as Record<EmailLocale, Record<string, string>>;

export const PAYMENT_METHOD = {
  vi: { 'bank-transfer': 'Chuyển khoản', cash: 'Tiền mặt', cod: 'Thu hộ (COD)' },
  en: { 'bank-transfer': 'Bank transfer', cash: 'Cash', cod: 'Cash on delivery' },
} as Record<EmailLocale, Record<string, string>>;

export const money = (n: unknown, locale: EmailLocale = 'vi') =>
  `${new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'vi-VN').format(Number(n) || 0)} ₫`;

export const formatDateTime = (iso: unknown, locale: EmailLocale = 'vi') => {
  if (!iso) return '';
  const d = new Date(String(iso));
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'vi-VN', {
    timeZone: TZ,
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(d);
};

export const formatDate = (iso: unknown, locale: EmailLocale = 'vi') => {
  if (!iso) return '';
  const d = new Date(String(iso));
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'vi-VN', { timeZone: TZ, day: '2-digit', month: '2-digit', year: 'numeric' }).format(d);
};

export const fill = (tpl: string, vars: Record<string, string | number | null | undefined>) =>
  tpl.replace(/\{(\w+)\}/g, (m, k: string) => (vars[k] === undefined || vars[k] === null ? m : String(vars[k])));

export const rows = (...list: [string, unknown][]): InfoRow[] =>
  list.filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '').map(([label, value]) => ({ label, value: String(value) }));

export const adminUrl = (collection: string, id: number | string) => `${emailEnv.serverUrl}/admin/collections/${collection}/${id}`;

type SiteSettingsDoc = {
  name?: string | null;
  phone?: string | null;
  phoneDisplay?: string | null;
  email?: string | null;
  address?: string | null;
  maps?: string | null;
  bankTransfer?: { bankName?: string | null; accountNumber?: string | null; accountName?: string | null; transferNote?: string | null } | null;
};

export async function getSite(req: PayloadRequest, locale: EmailLocale): Promise<SiteSettingsDoc> {
  try {
    return (await req.payload.findGlobal({ slug: 'site-settings', locale, fallbackLocale: 'vi', depth: 0, overrideAccess: true, req })) as unknown as SiteSettingsDoc;
  } catch {
    return {};
  }
}

export async function getBrand(req: PayloadRequest, locale: EmailLocale): Promise<Brand> {
  const site = await getSite(req, locale);
  return {
    name: site.name || "Linh's Furniture",
    phone: site.phoneDisplay || site.phone || null,
    email: site.email || null,
    address: site.address || null,
    siteUrl: emailEnv.serverUrl,
    logoUrl: process.env.EMAIL_LOGO_URL || null,
  };
}

// Tiêu đề + lời mở đầu: lấy từ cấu hình (nếu admin đã nhập), không thì dùng mặc định.
export function eventText(settings: EmailSettingsDoc, key: EmailEventKey, locale: EmailLocale, vars: Record<string, string | number | null | undefined>) {
  const def = EVENT_BY_KEY[key];
  const s = settings[key];
  return {
    subject: fill(s?.subject?.trim() || def.subject[locale], vars),
    intro: fill(s?.intro?.trim() || def.intro[locale], vars),
  };
}

export const isEventEnabled = (settings: EmailSettingsDoc, key: EmailEventKey) => settings[key]?.enabled !== false;

export type OrderItemDoc = { description?: string | null; quantity?: number | null; unitPrice?: number | null; lineTotal?: number | null };
export const lineItems = (items: OrderItemDoc[] | null | undefined, locale: EmailLocale): LineItem[] =>
  (items ?? []).map((it) => ({
    name: it.description || '—',
    quantity: Number(it.quantity) || 1,
    unitPrice: money(it.unitPrice, locale),
    lineTotal: money(it.lineTotal, locale),
  }));
