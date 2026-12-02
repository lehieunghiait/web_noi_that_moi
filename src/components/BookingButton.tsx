'use client';
import { useBooking } from './Booking';
import { useT } from './i18n/LocaleProvider';

export default function BookingButton({ className = 'btn btn-primary', product, children }: { className?: string; product?: string; children?: React.ReactNode }) {
  const { open } = useBooking();
  const t = useT();
  return <button type="button" className={className} onClick={() => open(product)}>{children ?? t.header.bookVisit}</button>;
}
