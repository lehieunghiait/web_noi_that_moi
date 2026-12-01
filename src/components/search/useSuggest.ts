'use client';
import { useEffect, useState } from 'react';
import { useLocale } from '@/components/i18n/LocaleProvider';
import type { Suggestion } from '@/lib/catalog/search';

export const SUGGEST_DEBOUNCE_MS = 250;

/** Gợi ý tìm kiếm có debounce + huỷ request cũ (gõ nhanh không gây chạy đua kết quả). */
export function useSuggest(q: string) {
  const locale = useLocale();
  const [data, setData] = useState<Suggestion | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const term = q.trim();

  useEffect(() => {
    if (term.length < 2) {
      setData(null);
      setStatus('idle');
      return;
    }
    const ctrl = new AbortController();
    setStatus('loading');
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(term)}&locale=${locale}`, { signal: ctrl.signal })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((json: Suggestion) => {
          setData(json);
          setStatus('idle');
        })
        .catch((err: unknown) => {
          if ((err as Error)?.name !== 'AbortError') setStatus('error');
        });
    }, SUGGEST_DEBOUNCE_MS);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [term, locale]);

  return { data: term.length < 2 ? null : data, status, term };
}
