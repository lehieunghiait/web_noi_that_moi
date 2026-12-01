// Khoảng thời gian cho Dashboard admin, tính theo giờ Việt Nam (Asia/Ho_Chi_Minh = UTC+7, không có giờ mùa hè).
// Mọi khoảng đều là [start, end): start tính, end không tính. Ngày được biểu diễn bằng chuỗi 'YYYY-MM-DD' theo giờ VN.
// File này thuần logic (không phụ thuộc Payload/React) để dùng chung server + client và test được.

export const VN_TZ = 'Asia/Ho_Chi_Minh';
const VN_OFFSET_MS = 7 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export const PRESETS = ['today', 'yesterday', 'last7', 'last30', 'thisMonth', 'lastMonth', 'custom'] as const;
export type Preset = (typeof PRESETS)[number];

export const PRESET_LABELS: Record<Preset, string> = {
  today: 'Hôm nay',
  yesterday: 'Hôm qua',
  last7: '7 ngày gần nhất',
  last30: '30 ngày gần nhất',
  thisMonth: 'Tháng này',
  lastMonth: 'Tháng trước',
  custom: 'Tùy chỉnh',
};

/** Phạm vi của biểu đồ doanh thu: theo bộ lọc chung, hoặc cố định 7 ngày / 30 ngày / 12 tháng. */
export const CHART_RANGES = ['filter', '7d', '30d', '12m'] as const;
export type ChartRange = (typeof CHART_RANGES)[number];

export type Granularity = 'day' | 'month';

export type Period = {
  preset: Preset;
  /** Ngày đầu / ngày cuối (bao gồm) theo giờ VN, dạng YYYY-MM-DD. */
  from: string;
  to: string;
  /** Mốc thời gian UTC (ISO) của khoảng hiện tại [start, end). */
  start: string;
  end: string;
  /** Kỳ trước dùng để so sánh. */
  prev: { from: string; to: string; start: string; end: string };
  /** Số ngày của kỳ hiện tại. */
  days: number;
  granularity: Granularity;
};

// ---------- Ngày theo giờ VN ----------

const isYmd = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`));

/** Ngày (YYYY-MM-DD) theo giờ VN của một thời điểm. */
export function vnYmd(d: Date | string | number): string {
  const t = new Date(d).getTime() + VN_OFFSET_MS;
  return new Date(t).toISOString().slice(0, 10);
}

/** Thời điểm 00:00 giờ VN của một ngày. */
export function vnStartOf(ymd: string): Date {
  return new Date(Date.parse(`${ymd}T00:00:00Z`) - VN_OFFSET_MS);
}

export function addDays(ymd: string, n: number): string {
  return new Date(Date.parse(`${ymd}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);
}

/** Cộng tháng, giữ ngày nhưng không vượt quá cuối tháng (31/03 - 1 tháng = 28/02). */
export function addMonths(ymd: string, n: number): string {
  const [y, m, d] = ymd.split('-').map(Number);
  const first = new Date(Date.UTC(y, m - 1 + n, 1));
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  first.setUTCDate(Math.min(d, last));
  return first.toISOString().slice(0, 10);
}

export const monthStart = (ymd: string) => `${ymd.slice(0, 7)}-01`;

export function daysBetween(fromYmd: string, toYmd: string): number {
  return Math.round((Date.parse(`${toYmd}T00:00:00Z`) - Date.parse(`${fromYmd}T00:00:00Z`)) / DAY_MS);
}

function range(from: string, to: string) {
  return { from, to, start: vnStartOf(from).toISOString(), end: vnStartOf(addDays(to, 1)).toISOString() };
}

/** Khoảng ngắn (≤ 62 ngày) vẽ theo ngày, dài hơn vẽ theo tháng. */
export const granularityFor = (days: number): Granularity => (days > 62 ? 'month' : 'day');

// Tối đa ~3 năm cho khoảng tùy chỉnh để truy vấn không quá nặng.
export const MAX_CUSTOM_DAYS = 3 * 366;

/**
 * Tính kỳ hiện tại + kỳ trước.
 * - Hôm nay ↔ hôm qua; Hôm qua ↔ hôm kia.
 * - 7 / 30 ngày gần nhất (tính cả hôm nay) ↔ 7 / 30 ngày liền trước.
 * - Tháng này (từ ngày 1 đến hôm nay) ↔ cùng kỳ tháng trước (ngày 1 → cùng ngày), để so sánh công bằng.
 * - Tháng trước ↔ tháng liền trước đó (trọn tháng).
 * - Tùy chỉnh ↔ khoảng liền trước có cùng số ngày.
 */
export function resolvePeriod(preset: Preset, opts: { now?: Date; from?: string | null; to?: string | null } = {}): Period {
  const today = vnYmd(opts.now ?? new Date());
  let from: string;
  let to: string;
  let prevFrom: string;
  let prevTo: string;

  switch (preset) {
    case 'today':
      from = to = today;
      prevFrom = prevTo = addDays(today, -1);
      break;
    case 'yesterday':
      from = to = addDays(today, -1);
      prevFrom = prevTo = addDays(today, -2);
      break;
    case 'last7':
    case 'last30': {
      const n = preset === 'last7' ? 7 : 30;
      to = today;
      from = addDays(today, -(n - 1));
      prevTo = addDays(from, -1);
      prevFrom = addDays(prevTo, -(n - 1));
      break;
    }
    case 'thisMonth': {
      from = monthStart(today);
      to = today;
      prevFrom = addMonths(from, -1);
      // Cùng số ngày đã qua trong tháng, nhưng không vượt quá cuối tháng trước.
      const prevMonthEnd = addDays(from, -1);
      const sameDay = addMonths(today, -1);
      prevTo = sameDay > prevMonthEnd ? prevMonthEnd : sameDay;
      break;
    }
    case 'lastMonth': {
      const thisMonth = monthStart(today);
      from = addMonths(thisMonth, -1);
      to = addDays(thisMonth, -1);
      prevFrom = addMonths(thisMonth, -2);
      prevTo = addDays(from, -1);
      break;
    }
    case 'custom': {
      let f = isYmd(opts.from) ? opts.from : null;
      let t = isYmd(opts.to) ? opts.to : null;
      if (!f && !t) return resolvePeriod('last30', opts);
      f = f ?? t!;
      t = t ?? f;
      if (f > t) [f, t] = [t, f];
      if (daysBetween(f, t) + 1 > MAX_CUSTOM_DAYS) f = addDays(t, -(MAX_CUSTOM_DAYS - 1));
      from = f;
      to = t;
      const n = daysBetween(from, to) + 1;
      prevTo = addDays(from, -1);
      prevFrom = addDays(prevTo, -(n - 1));
      break;
    }
    default:
      return resolvePeriod('last30', opts);
  }

  const days = daysBetween(from, to) + 1;
  return { preset, ...range(from, to), prev: range(prevFrom, prevTo), days, granularity: granularityFor(days) };
}

/** Khoảng của biểu đồ doanh thu: theo bộ lọc chung, hoặc 7 ngày / 30 ngày / 12 tháng gần nhất. */
export function resolveChartPeriod(chart: ChartRange, filter: Period, now: Date = new Date()): Period {
  if (chart === '7d') return resolvePeriod('last7', { now });
  if (chart === '30d') return resolvePeriod('last30', { now });
  if (chart === '12m') {
    const today = vnYmd(now);
    const from = addMonths(monthStart(today), -11);
    const prevFrom = addMonths(from, -12);
    const cur = range(from, today);
    return {
      preset: 'custom',
      ...cur,
      prev: range(prevFrom, addDays(from, -1)),
      days: daysBetween(from, today) + 1,
      granularity: 'month',
    };
  }
  return filter;
}

// ---------- Chia khoảng thành các điểm của biểu đồ ----------

export type Bucket = { key: string; start: number; end: number };

/** Các mốc (ngày hoặc tháng) của một khoảng; mốc đầu/cuối bị cắt theo khoảng. */
export function buckets(from: string, to: string, granularity: Granularity): Bucket[] {
  const out: Bucket[] = [];
  const endMs = vnStartOf(addDays(to, 1)).getTime();
  if (granularity === 'day') {
    for (let d = from; d <= to; d = addDays(d, 1)) {
      out.push({ key: d, start: vnStartOf(d).getTime(), end: vnStartOf(addDays(d, 1)).getTime() });
    }
    return out;
  }
  for (let m = monthStart(from); m <= to; m = addMonths(m, 1)) {
    const s = m < from ? from : m;
    const next = addMonths(m, 1);
    out.push({ key: m.slice(0, 7), start: vnStartOf(s).getTime(), end: Math.min(vnStartOf(next).getTime(), endMs) });
  }
  return out;
}

// ---------- Hiển thị ----------

export const fmtYmd = (ymd: string) => `${ymd.slice(8, 10)}/${ymd.slice(5, 7)}/${ymd.slice(0, 4)}`;

export function fmtRange(from: string, to: string) {
  if (from === to) return fmtYmd(from);
  if (from.slice(0, 4) === to.slice(0, 4)) return `${from.slice(8, 10)}/${from.slice(5, 7)} – ${fmtYmd(to)}`;
  return `${fmtYmd(from)} – ${fmtYmd(to)}`;
}

/** Nhãn trục / tooltip của một điểm: 01/12 (ngày) hoặc T12/2026 (tháng). */
export function fmtBucket(key: string, granularity: Granularity, long = false) {
  if (granularity === 'month') return long ? `Tháng ${Number(key.slice(5, 7))}/${key.slice(0, 4)}` : `T${Number(key.slice(5, 7))}`;
  return long ? fmtYmd(key) : `${key.slice(8, 10)}/${key.slice(5, 7)}`;
}
