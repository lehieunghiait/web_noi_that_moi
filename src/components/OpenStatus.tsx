'use client';
import { useEffect, useState } from 'react';
import { HOURS, type Hours } from '@/data/site';
import { getOpenStatus } from '@/lib/hours';
import { useLocale, useT } from './i18n/LocaleProvider';

/** Hiển thị trạng thái mở cửa; tính ở trình duyệt để luôn đúng giờ thực, cập nhật mỗi phút. */
export default function OpenStatus({ className = '', hours = HOURS }: { className?: string; hours?: Hours }) {
  const [s, setS] = useState<ReturnType<typeof getOpenStatus> | null>(null);
  const locale = useLocale();
  const t = useT();
  useEffect(() => {
    const tick = () => setS(getOpenStatus(new Date(), hours, locale));
    tick();
    const timer = setInterval(tick, 60_000);
    return () => clearInterval(timer);
  }, [hours, locale]);
  return (
    <span className={`status ${s?.isOpen ? 'is-open' : 'is-closed'} ${className}`} aria-live="polite">
      <span className="status-dot" aria-hidden="true" />
      {s ? s.text : t.hours.defaultText}
    </span>
  );
}
