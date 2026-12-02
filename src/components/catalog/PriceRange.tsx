'use client';
import { useEffect, useId, useState } from 'react';
import { useT } from '@/components/i18n/LocaleProvider';

const fmt = (n: number) => new Intl.NumberFormat('vi-VN').format(n);
const parse = (s: string) => {
  const n = Number(s.replace(/[^\d]/g, ''));
  return Number.isFinite(n) && n > 0 ? n : undefined;
};
const STEP = 500_000;

/** Khoảng giá: thanh trượt 2 đầu + 2 ô nhập số. Gửi giá trị khi thả chuột / rời ô / Enter (không tải lại liên tục). */
export default function PriceRange({
  bounds,
  min,
  max,
  onCommit,
}: {
  bounds: { min: number; max: number };
  min?: number;
  max?: number;
  onCommit: (min: number | undefined, max: number | undefined) => void;
}) {
  const t = useT().filters;
  const id = useId();
  const lo = Math.floor(bounds.min / STEP) * STEP;
  const hi = Math.max(Math.ceil(bounds.max / STEP) * STEP, lo + STEP);
  const [a, setA] = useState(min ?? lo);
  const [b, setB] = useState(max ?? hi);
  const [ta, setTa] = useState(min !== undefined ? fmt(min) : '');
  const [tb, setTb] = useState(max !== undefined ? fmt(max) : '');

  useEffect(() => {
    setA(min ?? lo);
    setB(max ?? hi);
    setTa(min !== undefined ? fmt(min) : '');
    setTb(max !== undefined ? fmt(max) : '');
  }, [min, max, lo, hi]);

  const commit = (na: number, nb: number) => {
    const [x, y] = na <= nb ? [na, nb] : [nb, na];
    onCommit(x > lo ? x : undefined, y < hi ? y : undefined);
  };
  const pct = (v: number) => ((v - lo) / (hi - lo)) * 100;

  return (
    <div className="prange">
      <div className="prange-track" style={{ '--a': `${pct(Math.min(a, b))}%`, '--b': `${pct(Math.max(a, b))}%` } as React.CSSProperties}>
        <input
          type="range"
          min={lo}
          max={hi}
          step={STEP}
          value={a}
          aria-label={t.priceMin}
          aria-valuetext={`${fmt(a)}₫`}
          onChange={(e) => {
            const v = Number(e.target.value);
            setA(v);
            setTa(v > lo ? fmt(v) : '');
          }}
          onPointerUp={() => commit(a, b)}
          onKeyUp={(e) => e.key.startsWith('Arrow') && commit(a, b)}
        />
        <input
          type="range"
          min={lo}
          max={hi}
          step={STEP}
          value={b}
          aria-label={t.priceMax}
          aria-valuetext={`${fmt(b)}₫`}
          onChange={(e) => {
            const v = Number(e.target.value);
            setB(v);
            setTb(v < hi ? fmt(v) : '');
          }}
          onPointerUp={() => commit(a, b)}
          onKeyUp={(e) => e.key.startsWith('Arrow') && commit(a, b)}
        />
      </div>
      <div className="prange-inputs">
        <label htmlFor={`${id}-min`} className="sr-only">{t.priceMin}</label>
        <input
          id={`${id}-min`}
          inputMode="numeric"
          placeholder={fmt(lo)}
          value={ta}
          onChange={(e) => setTa(e.target.value)}
          onBlur={() => {
            const v = parse(ta);
            commit(v ?? lo, parse(tb) ?? hi);
          }}
          onKeyDown={(e) => e.key === 'Enter' && (e.currentTarget as HTMLInputElement).blur()}
        />
        <span aria-hidden="true">–</span>
        <label htmlFor={`${id}-max`} className="sr-only">{t.priceMax}</label>
        <input
          id={`${id}-max`}
          inputMode="numeric"
          placeholder={fmt(hi)}
          value={tb}
          onChange={(e) => setTb(e.target.value)}
          onBlur={() => {
            const v = parse(tb);
            commit(parse(ta) ?? lo, v ?? hi);
          }}
          onKeyDown={(e) => e.key === 'Enter' && (e.currentTarget as HTMLInputElement).blur()}
        />
        <span className="muted xsmall">{t.priceUnit}</span>
      </div>
    </div>
  );
}
