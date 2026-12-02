import { INTL_LOCALE, type Locale } from './config';

/** Ngày đăng bài: 01/12/2026 (VI) / 12/01/2026 (EN), theo giờ Việt Nam. */
export const formatDate = (iso?: string, locale: Locale = 'vi') => {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString(INTL_LOCALE[locale], { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
};
