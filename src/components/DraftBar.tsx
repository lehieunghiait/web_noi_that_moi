'use client';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useT } from './i18n/LocaleProvider';

function Bar() {
  const pathname = usePathname() || '/';
  const t = useT().draft;
  const qs = useSearchParams()?.toString();
  const path = qs ? `${pathname}?${qs}` : pathname;
  return (
    <div
      role="status"
      style={{
        position: 'fixed', left: 16, bottom: 16, zIndex: 9999,
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 14px', borderRadius: 999,
        background: '#2B2420', color: '#FBF8F3',
        fontSize: 13, lineHeight: 1.2, boxShadow: '0 6px 20px rgba(0,0,0,.18)',
      }}
    >
      <span>{t.viewing}</span>
      <span aria-hidden="true">·</span>
      {/* Route handler → dùng <a> thường, không dùng next/link */}
      <a href={`/api/exit-preview?path=${encodeURIComponent(path)}`} style={{ color: 'inherit', fontWeight: 600, textDecoration: 'underline' }}>
        {t.exit}
      </a>
    </div>
  );
}

/** Thanh nhỏ báo đang ở chế độ xem trước bản nháp (draft mode), kèm nút thoát. */
export default function DraftBar() {
  return (
    <Suspense fallback={null}>
      <Bar />
    </Suspense>
  );
}
