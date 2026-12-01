// Định dạng số / tiền / giờ cho Dashboard (giờ Việt Nam).
import { VN_TZ } from '../../../lib/dashboard/period';

const num = new Intl.NumberFormat('vi-VN');
export const fmtNum = (n: number) => num.format(n);
export const vnd = (n: number) => `${num.format(Math.round(n))} ₫`;

/** Rút gọn cho trục biểu đồ / thẻ: 1,2 tỷ · 350 tr · 12 N. */
export function compactVnd(n: number) {
  const f = (v: number) => new Intl.NumberFormat('vi-VN', { maximumFractionDigits: v < 10 ? 1 : 0 }).format(v);
  if (n >= 1e9) return `${f(n / 1e9)} tỷ`;
  if (n >= 1e6) return `${f(n / 1e6)} tr`;
  if (n >= 1e3) return `${f(n / 1e3)} N`;
  return num.format(n);
}

export const timeFmt = new Intl.DateTimeFormat('vi-VN', { timeZone: VN_TZ, hour: '2-digit', minute: '2-digit' });
export const dateTimeFmt = new Intl.DateTimeFormat('vi-VN', {
  timeZone: VN_TZ,
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});
