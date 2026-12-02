// Cấu hình ngôn ngữ của website (khớp với localization của Payload: vi | en).
// Dùng được ở server, client và middleware (không import Payload / Node API ở đây).

export const LOCALES = ['vi', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'vi';

/** Cookie ghi nhớ ngôn ngữ khách đã chọn bằng nút chuyển ngôn ngữ (không đoán theo trình duyệt). */
export const LOCALE_COOKIE = 'lf-locale';
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const isLocale = (v: unknown): v is Locale => v === 'vi' || v === 'en';
export const asLocale = (v: unknown): Locale => (isLocale(v) ? v : DEFAULT_LOCALE);

/** Mã ngôn ngữ cho Intl / og:locale. */
export const INTL_LOCALE: Record<Locale, string> = { vi: 'vi-VN', en: 'en-US' };
export const OG_LOCALE: Record<Locale, string> = { vi: 'vi_VN', en: 'en_US' };
