'use client';
import { createContext, useCallback, useContext, useMemo } from 'react';
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config';
import { DICT, type Dict } from '@/lib/i18n/dict';
import { localizePath } from '@/lib/i18n/routing';

type Ctx = { locale: Locale; t: Dict };
const LocaleCtx = createContext<Ctx>({ locale: DEFAULT_LOCALE, t: DICT[DEFAULT_LOCALE] });

/** Ngôn ngữ của trang hiện tại (lấy từ segment [lang]) cho client component. */
export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const value = useMemo(() => ({ locale, t: DICT[locale] }), [locale]);
  return <LocaleCtx.Provider value={value}>{children}</LocaleCtx.Provider>;
}

export const useLocale = () => useContext(LocaleCtx).locale;
export const useT = () => useContext(LocaleCtx).t;

/** Hàm đổi đường dẫn tiếng Việt → URL theo ngôn ngữ hiện tại (cho router.push, href động). */
export function useLocalizedHref() {
  const locale = useLocale();
  return useCallback((href: string) => localizePath(href, locale), [locale]);
}
