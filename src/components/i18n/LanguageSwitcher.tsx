'use client';
import { usePathname } from 'next/navigation';
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, type Locale } from '@/lib/i18n/config';
import { switchLocalePath } from '@/lib/i18n/routing';
import { useLocale, useT } from './LocaleProvider';

/** Ghi nhớ lựa chọn ngôn ngữ (cookie 1 năm). */
export function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

/**
 * Nút chuyển VI ↔ EN: giữ đúng trang hiện tại (kể cả bộ lọc trên URL), lưu cookie.
 * Dùng <a> thường (tải lại trang) để <html lang>, metadata và dữ liệu CMS đổi trọn vẹn theo ngôn ngữ mới.
 */
export default function LanguageSwitcher({ className, long = false, onSwitch }: { className?: string; long?: boolean; onSwitch?: () => void }) {
  const locale = useLocale();
  const t = useT();
  const pathname = usePathname() || '/';
  const target: Locale = locale === 'vi' ? 'en' : 'vi';
  const href = switchLocalePath(pathname, target);
  return (
    <a
      href={href}
      hrefLang={target}
      lang={target}
      className={className}
      aria-label={t.header.switchTo}
      onClick={(e) => {
        rememberLocale(target);
        onSwitch?.();
        // Giữ query (bộ lọc, trang) + hash hiện tại.
        const extra = `${window.location.search}${window.location.hash}`;
        if (extra) {
          e.preventDefault();
          window.location.assign(switchLocalePath(`${pathname}${extra}`, target));
        }
      }}
    >
      {long ? t.header.switchLong : t.header.switchLabel}
    </a>
  );
}
