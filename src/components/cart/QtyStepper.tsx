'use client';
import { useCart } from './CartProvider';

/** Ô số lượng − n + (tối thiểu 1, tối đa `max`). */
export default function QtyStepper({
  value,
  max,
  onChange,
  disabled,
  size = 'md',
  label,
}: {
  value: number;
  max: number;
  onChange: (n: number) => void;
  disabled?: boolean;
  size?: 'sm' | 'md';
  label?: string;
}) {
  const { t } = useCart();
  const hi = Math.max(1, max);
  return (
    <div className={`qty qty-${size}`} role="group" aria-label={label || t.quantity}>
      <button type="button" className="qty-btn" aria-label={t.decrease} disabled={disabled || value <= 1} onClick={() => onChange(value - 1)}>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
      <input
        className="qty-input"
        type="number"
        inputMode="numeric"
        min={1}
        max={hi}
        value={value}
        disabled={disabled}
        aria-label={t.quantity}
        onChange={(e) => {
          const n = parseInt(e.target.value, 10);
          if (Number.isFinite(n)) onChange(Math.max(1, Math.min(n, hi)));
        }}
      />
      <button type="button" className="qty-btn" aria-label={t.increase} disabled={disabled || value >= hi} onClick={() => onChange(value + 1)}>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    </div>
  );
}
