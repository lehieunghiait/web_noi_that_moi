'use client';
import { useT } from './LocaleProvider';
import type { Dict } from '@/lib/i18n/dict';

type Leaf<T> = { [K in keyof T & string]: T[K] extends string ? K : T[K] extends Record<string, unknown> ? `${K}.${Leaf<T[K]>}` : never }[keyof T & string];
export type DictKey = Leaf<Dict>;

/** Chuỗi giao diện theo ngôn ngữ hiện tại, dùng được bên trong server component không biết locale. */
export default function Tr({ k }: { k: DictKey }) {
  const t = useT() as unknown as Record<string, Record<string, unknown>>;
  const [group, key] = k.split('.');
  const v = t[group]?.[key];
  return <>{typeof v === 'string' ? v : k}</>;
}
