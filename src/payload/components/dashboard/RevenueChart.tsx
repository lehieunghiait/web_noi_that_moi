'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { fmtBucket, type Granularity } from '../../../lib/dashboard/period';
import type { SeriesPoint } from '../../../lib/dashboard/metrics';
import { compactVnd, vnd } from './format';

// Biểu đồ đường SVG thuần (dự án chưa có thư viện biểu đồ nên không cài thêm).
// Hai đường: kỳ hiện tại (nâu gỗ, nét liền + vùng tô nhạt) và kỳ trước (taupe, nét đứt), căn theo thứ tự mốc.

type Props = { current: SeriesPoint[]; previous: SeriesPoint[]; granularity: Granularity; showPrevious: boolean };

const H = 240;
const PAD = { top: 16, right: 12, bottom: 28, left: 56 };

function niceMax(v: number) {
  if (v <= 0) return 1_000_000;
  const exp = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / exp;
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  return nice * exp;
}

export function RevenueChart({ current, previous, granularity, showPrevious }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(720);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.round(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const n = Math.max(current.length, showPrevious ? previous.length : 0, 1);
  const prev = showPrevious ? previous : [];
  const max = niceMax(Math.max(0, ...current.map((p) => p.value), ...prev.map((p) => p.value)));
  const innerW = width - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (n === 1 ? innerW / 2 : (i * innerW) / (n - 1));
  const y = (v: number) => PAD.top + innerH - (v / max) * innerH;

  const path = (pts: SeriesPoint[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join('');
  const area = current.length
    ? `${path(current)}L${x(current.length - 1).toFixed(1)},${y(0)}L${x(0).toFixed(1)},${y(0)}Z`
    : '';

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max);
  // Nhãn trục X thưa dần theo độ rộng để không chồng nhau.
  const maxLabels = Math.max(2, Math.floor(innerW / (granularity === 'month' ? 44 : 52)));
  const step = Math.max(1, Math.ceil(n / maxLabels));
  const labelIdx = useMemo(() => {
    const idx: number[] = [];
    for (let i = 0; i < current.length; i += step) idx.push(i);
    const last = current.length - 1;
    if (last > 0 && idx[idx.length - 1] !== last) {
      if (last - idx[idx.length - 1] < step * 0.75) idx.pop();
      idx.push(last);
    }
    return idx;
  }, [current.length, step]);

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * innerW;
    const i = n === 1 ? 0 : Math.round((px / innerW) * (n - 1));
    setHover(Math.min(n - 1, Math.max(0, i)));
  };

  const hc = hover !== null ? current[hover] : undefined;
  const hp = hover !== null ? prev[hover] : undefined;
  const tipLeft = hover !== null ? Math.min(Math.max(x(hover), 90), width - 90) : 0;

  return (
    <div className="lf-chart" ref={wrapRef}>
      <svg width={width} height={H} role="img" aria-label="Biểu đồ doanh thu kỳ này so với kỳ trước">
        <defs>
          <linearGradient id="lfRevFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--lf-wood)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--lf-wood)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line className="lf-chart__grid" x1={PAD.left} x2={width - PAD.right} y1={y(t)} y2={y(t)} />
            <text className="lf-chart__ytick" x={PAD.left - 10} y={y(t)} dy="0.32em" textAnchor="end">
              {compactVnd(t)}
            </text>
          </g>
        ))}
        {labelIdx.map((i) => (
          <text key={i} className="lf-chart__xtick" x={x(i)} y={H - 8} textAnchor={i === 0 && n > 1 ? 'start' : i === n - 1 && n > 1 ? 'end' : 'middle'}>
            {fmtBucket(current[i].key, granularity)}
          </text>
        ))}
        {prev.length ? <path className="lf-chart__line lf-chart__line--prev" d={path(prev)} /> : null}
        {area ? <path d={area} fill="url(#lfRevFill)" /> : null}
        {current.length ? <path className="lf-chart__line" d={path(current)} /> : null}
        {current.length === 1 ? <circle className="lf-chart__dot" cx={x(0)} cy={y(current[0].value)} r={4} /> : null}
        {hover !== null ? (
          <g>
            <line className="lf-chart__cursor" x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={PAD.top + innerH} />
            {hp ? <circle className="lf-chart__dot lf-chart__dot--prev" cx={x(hover)} cy={y(hp.value)} r={4} /> : null}
            {hc ? <circle className="lf-chart__dot" cx={x(hover)} cy={y(hc.value)} r={4.5} /> : null}
          </g>
        ) : null}
        <rect
          x={PAD.left}
          y={PAD.top}
          width={innerW}
          height={innerH}
          fill="transparent"
          onPointerMove={onMove}
          onPointerDown={onMove}
          onPointerLeave={() => setHover(null)}
        />
      </svg>
      {hover !== null && (hc || hp) ? (
        <div className="lf-chart__tip" style={{ left: tipLeft }} role="status">
          {hc ? (
            <div className="lf-chart__tip-row">
              <span className="lf-dot" style={{ background: 'var(--lf-wood)' }} />
              <span>{fmtBucket(hc.key, granularity, true)}</span>
              <strong>{vnd(hc.value)}</strong>
            </div>
          ) : null}
          {hp ? (
            <div className="lf-chart__tip-row lf-chart__tip-row--prev">
              <span className="lf-dot" style={{ background: 'var(--lf-taupe)' }} />
              <span>{fmtBucket(hp.key, granularity, true)}</span>
              <strong>{vnd(hp.value)}</strong>
            </div>
          ) : null}
          {hc ? <small>{hc.count} đơn đã thanh toán</small> : null}
        </div>
      ) : null}
    </div>
  );
}
