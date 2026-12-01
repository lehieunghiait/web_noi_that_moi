'use client';
import { useSearchParams } from 'next/navigation';
import { useT } from '@/components/i18n/LocaleProvider';

/** Tiêu đề trang tìm kiếm theo từ khoá trên URL. */
export default function SearchHeading() {
  const t = useT().search;
  const q = (useSearchParams()?.get('q') ?? '').trim();
  return (
    <>
      <p className="kicker accent">{t.pageTitle}</p>
      <h1 className="h2">{q ? t.resultsFor(q) : t.pageTitle}</h1>
      {!q && <p className="muted plist-intro">{t.emptyQuery}</p>}
    </>
  );
}
