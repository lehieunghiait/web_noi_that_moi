// Số liệu Dashboard admin. Mọi truy vấn chạy với quyền của người đang đăng nhập (overrideAccess: false),
// nên Sale chỉ thấy khách / lịch hẹn / đơn hàng được giao cho mình. Không có số liệu giả hay hardcode.
import type { Payload, TypedUser, Where } from 'payload';
import {
  CHART_RANGES,
  PRESETS,
  resolveChartPeriod,
  resolvePeriod,
  vnYmd,
  vnStartOf,
  addDays,
  type ChartRange,
  type Period,
  type Preset,
} from '../../lib/dashboard/period';
import { compare, revenueSeries, sumSeries, type Comparison, type RevenueOrder, type SeriesPoint } from '../../lib/dashboard/metrics';

export const LEAD_STATUSES: { value: string; label: string; color: string }[] = [
  { value: 'new', label: 'Mới', color: '#8B542F' },
  { value: 'contacted', label: 'Đã liên hệ', color: '#B08463' },
  { value: 'booked', label: 'Đã hẹn', color: '#7A8B6F' },
  { value: 'visited', label: 'Đã đến showroom', color: '#C9A27A' },
  { value: 'converted', label: 'Đã chốt', color: '#4F7A5A' },
  { value: 'dropped', label: 'Đã huỷ', color: '#B9AFA4' },
];

export type DashboardQuery = { preset: Preset; from?: string | null; to?: string | null; compare: boolean; chart: ChartRange };

export type AlertItem = {
  key: 'pendingOrders' | 'leadsFollowUp' | 'upcomingAppointments' | 'productsNoImage' | 'productsDraft';
  count: number;
  title: string;
  description: string;
  href: string;
  tone: 'danger' | 'warning' | 'info';
};

export type TodayAppointment = { id: number | string; scheduledAt: string | null; customerName: string; phone: string | null; status: string };

export type DashboardStats = {
  generatedAt: string;
  isAdmin: boolean;
  query: DashboardQuery;
  period: Period;
  kpis: {
    leads: Comparison;
    pendingOrders: { backlog: number; backlogTotal: number; inPeriod: Comparison };
    appointments: Comparison;
    products: { published: number; total: number; added: Comparison };
  };
  revenue: {
    period: Period;
    total: Comparison;
    orders: Comparison;
    current: SeriesPoint[];
    previous: SeriesPoint[];
  };
  leadStatus: { value: string; label: string; color: string; count: number }[];
  today: { date: string; start: string; end: string; appointments: TodayAppointment[] };
  alerts: AlertItem[];
};

/** Đọc tham số từ URL (?preset=last7&from=&to=&compare=1&chart=filter), giá trị lạ thì về mặc định. */
export function parseDashboardQuery(params: URLSearchParams | Record<string, string | null | undefined>): DashboardQuery {
  const get = (k: string) => (params instanceof URLSearchParams ? params.get(k) : (params[k] ?? null));
  const preset = (PRESETS as readonly string[]).includes(get('preset') ?? '') ? (get('preset') as Preset) : 'last7';
  const chart = (CHART_RANGES as readonly string[]).includes(get('chart') ?? '') ? (get('chart') as ChartRange) : 'filter';
  const cmp = get('compare');
  return { preset, from: get('from'), to: get('to'), compare: cmp === null || cmp === '' ? true : cmp !== '0' && cmp !== 'false', chart };
}

const between = (field: string, start: string, end: string): Where => ({
  and: [{ [field]: { greater_than_equal: start } }, { [field]: { less_than: end } }],
});

// Đơn được ghi nhận doanh thu: đã xác nhận thanh toán và không bị huỷ (đơn hoàn tiền / chờ thanh toán không tính).
export const REVENUE_WHERE: Where = { and: [{ paymentStatus: { equals: 'confirmed' } }, { status: { not_equals: 'cancelled' } }] };
// Đơn chờ thanh toán còn hiệu lực (bỏ đơn đã huỷ).
export const PENDING_WHERE: Where = { and: [{ paymentStatus: { equals: 'pending' } }, { status: { not_equals: 'cancelled' } }] };

export async function getDashboardStats(payload: Payload, user: TypedUser, query: DashboardQuery, now: Date = new Date()): Promise<DashboardStats> {
  const roles = ((user as { roles?: string[] | null }).roles ?? []) as string[];
  const isAdmin = roles.includes('admin');
  const scope = (where: Where = {}): Where => (isAdmin ? where : { and: [where, { assignedTo: { equals: user.id } }] });
  const opts = { overrideAccess: false, user } as const;
  const count = (collection: 'leads' | 'orders' | 'appointments' | 'products', where: Where) =>
    payload.count({ collection, where, ...opts }).then((r) => r.totalDocs);

  const period = resolvePeriod(query.preset, { now, from: query.from, to: query.to });
  const chartPeriod = resolveChartPeriod(query.chart, period, now);
  const { start, end, prev } = period;

  const todayYmd = vnYmd(now);
  const todayStart = vnStartOf(todayYmd).toISOString();
  const todayEnd = vnStartOf(addDays(todayYmd, 1)).toISOString();
  const nowIso = now.toISOString();
  const in24h = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();
  const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();

  // Đơn doanh thu của cả kỳ hiện tại + kỳ trước (của biểu đồ) trong một truy vấn, chỉ lấy 3 cột cần thiết.
  const revStart = chartPeriod.prev.start;
  const revEnd = chartPeriod.end;
  const revenueOrdersQuery = payload.find({
    collection: 'orders',
    where: scope({
      and: [
        REVENUE_WHERE,
        {
          or: [
            between('paymentConfirmedAt', revStart, revEnd),
            { and: [{ paymentConfirmedAt: { exists: false } }, between('createdAt', revStart, revEnd)] },
          ],
        },
      ],
    }),
    select: { total: true, paymentConfirmedAt: true, createdAt: true },
    pagination: false,
    depth: 0,
    ...opts,
  });

  const appointmentsActive: Where = { status: { not_equals: 'cancelled' } };

  const [
    leadsCur,
    leadsPrev,
    backlog,
    pendingCur,
    pendingPrev,
    apptCur,
    apptPrev,
    published,
    productTotal,
    productsCur,
    productsPrev,
    statusCounts,
    todayAppts,
    revenueOrders,
    leadsFollowUp,
    upcoming,
    noImage,
    drafts,
  ] = await Promise.all([
    count('leads', scope(between('createdAt', start, end))),
    count('leads', scope(between('createdAt', prev.start, prev.end))),
    payload.find({ collection: 'orders', where: scope(PENDING_WHERE), select: { total: true }, pagination: false, depth: 0, ...opts }),
    count('orders', scope({ and: [PENDING_WHERE, between('createdAt', start, end)] })),
    count('orders', scope({ and: [PENDING_WHERE, between('createdAt', prev.start, prev.end)] })),
    count('appointments', scope({ and: [appointmentsActive, between('scheduledAt', start, end)] })),
    count('appointments', scope({ and: [appointmentsActive, between('scheduledAt', prev.start, prev.end)] })),
    count('products', { _status: { equals: 'published' } }),
    count('products', {}),
    count('products', between('createdAt', start, end)),
    count('products', between('createdAt', prev.start, prev.end)),
    Promise.all(LEAD_STATUSES.map((s) => count('leads', scope({ status: { equals: s.value } })))),
    payload.find({
      collection: 'appointments',
      where: scope(between('scheduledAt', todayStart, todayEnd)),
      sort: 'scheduledAt',
      limit: 50,
      depth: 0,
      ...opts,
    }),
    revenueOrdersQuery,
    // Cảnh báo: khách mới chưa được liên hệ sau 24 giờ.
    count('leads', scope({ and: [{ status: { equals: 'new' } }, { createdAt: { less_than: dayAgo } }] })),
    // Cảnh báo: lịch hẹn trong 24 giờ tới (chưa đến / chưa huỷ).
    count('appointments', scope({ and: [{ status: { in: ['scheduled', 'confirmed'] } }, between('scheduledAt', nowIso, in24h)] })),
    isAdmin ? count('products', { featuredImage: { exists: false } }) : Promise.resolve(0),
    isAdmin ? count('products', { _status: { equals: 'draft' } }) : Promise.resolve(0),
  ]);

  const backlogTotal = backlog.docs.reduce((s, o) => s + (Number((o as { total?: number }).total) || 0), 0);

  const orders = revenueOrders.docs as unknown as RevenueOrder[];
  const current = revenueSeries(orders, chartPeriod.from, chartPeriod.to, chartPeriod.granularity);
  const previous = revenueSeries(orders, chartPeriod.prev.from, chartPeriod.prev.to, chartPeriod.granularity);
  const countOrders = (s: SeriesPoint[]) => s.reduce((a, p) => a + p.count, 0);

  const enc = encodeURIComponent;
  const alerts: AlertItem[] = [];
  if (backlog.docs.length)
    alerts.push({
      key: 'pendingOrders',
      count: backlog.docs.length,
      title: 'Đơn hàng chờ thanh toán',
      description: 'Kiểm tra chuyển khoản và xác nhận thanh toán.',
      href: '/admin/collections/orders?where[and][0][paymentStatus][equals]=pending&where[and][1][status][not_equals]=cancelled&sort=createdAt',
      tone: 'warning',
    });
  if (upcoming)
    alerts.push({
      key: 'upcomingAppointments',
      count: upcoming,
      title: 'Lịch hẹn sắp diễn ra',
      description: 'Trong 24 giờ tới – nhắc khách và chuẩn bị showroom.',
      href: `/admin/collections/appointments?where[and][0][scheduledAt][greater_than_equal]=${enc(nowIso)}&where[and][1][scheduledAt][less_than]=${enc(in24h)}&sort=scheduledAt`,
      tone: 'info',
    });
  if (leadsFollowUp)
    alerts.push({
      key: 'leadsFollowUp',
      count: leadsFollowUp,
      title: 'Khách hàng cần liên hệ',
      description: 'Khách mới đã chờ hơn 24 giờ nhưng chưa được liên hệ.',
      href: `/admin/collections/leads?where[and][0][status][equals]=new&where[and][1][createdAt][less_than]=${enc(dayAgo)}&sort=createdAt`,
      tone: 'danger',
    });
  if (noImage)
    alerts.push({
      key: 'productsNoImage',
      count: noImage,
      title: 'Sản phẩm chưa có ảnh',
      description: 'Thiếu ảnh đại diện, hiển thị kém trên website.',
      href: '/admin/collections/products?where[featuredImage][exists]=false',
      tone: 'warning',
    });
  if (drafts)
    alerts.push({
      key: 'productsDraft',
      count: drafts,
      title: 'Sản phẩm bản nháp',
      description: 'Chưa đăng bán – xem lại và xuất bản.',
      href: '/admin/collections/products?where[_status][equals]=draft',
      tone: 'info',
    });

  return {
    generatedAt: now.toISOString(),
    isAdmin,
    query,
    period,
    kpis: {
      leads: compare(leadsCur, leadsPrev, 'up-good'),
      pendingOrders: { backlog: backlog.docs.length, backlogTotal, inPeriod: compare(pendingCur, pendingPrev, 'up-bad') },
      appointments: compare(apptCur, apptPrev, 'up-good'),
      products: { published, total: productTotal, added: compare(productsCur, productsPrev, 'up-good') },
    },
    revenue: {
      period: chartPeriod,
      total: compare(sumSeries(current), sumSeries(previous), 'up-good'),
      orders: compare(countOrders(current), countOrders(previous), 'up-good'),
      current,
      previous,
    },
    leadStatus: LEAD_STATUSES.map((s, i) => ({ ...s, count: statusCounts[i] })),
    today: {
      date: todayYmd,
      start: todayStart,
      end: todayEnd,
      appointments: todayAppts.docs.map((d) => {
        const a = d as unknown as { id: number | string; scheduledAt?: string | null; customerName?: string | null; phone?: string | null; status?: string | null };
        return { id: a.id, scheduledAt: a.scheduledAt ?? null, customerName: a.customerName ?? 'Khách hàng', phone: a.phone ?? null, status: a.status ?? 'scheduled' };
      }),
    },
    alerts,
  };
}
