'use client';
import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { localizePath } from '@/lib/i18n/routing';
import { useLocale } from './LocaleProvider';

type Props = ComponentProps<typeof NextLink>;

/**
 * next/link tự gắn ngôn ngữ: truyền đường dẫn tiếng Việt ("/san-pham/x"), ở trang tiếng Anh sẽ thành "/en/products/x".
 * Link ngoài / tel: / mailto: giữ nguyên.
 */
export default function Link({ href, ...rest }: Props) {
  const locale = useLocale();
  const to = typeof href === 'string' ? localizePath(href, locale) : href;
  return <NextLink href={to} {...rest} />;
}
