import type { Payload, TypedUser, Where } from 'payload';
import React from 'react';

type Props = { payload: Payload; user?: TypedUser | null };

const LEAD_STATUSES: { value: string; label: string; color: string }[] = [
  { value: 'new', label: 'Mới', color: '#2563eb' },
  { value: 'contacted', label: 'Đã liên hệ', color: '#0891b2' },
  { value: 'booked', label: 'Đã hẹn', color: '#7c3aed' },
  { value: 'visited', label: 'Đã đến showroom', color: '#d97706' },
  { value: 'converted', label: 'Đã chốt', color: '#16a34a' },
  { value: 'dropped', label: 'Đã huỷ', color: '#6b7280' },
];

const APPOINTMENT_STATUS: Record<string, string> = {
  scheduled: 'Đã đặt',
  confirmed: 'Đã xác nhận',
  visited: 'Đã đến',
  'no-show': 'Không đến',
  cancelled: 'Đã huỷ',
};

const TZ = 'Asia/Ho_Chi_Minh';
const vnd = (n: number) => new Intl.NumberFormat('vi-VN').format(n) + ' ₫';

// Đầu/cuối ngày hôm nay theo giờ Việt Nam.
function todayRange() {
  const ymd = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const start = new Date(`${ymd}T00:00:00+07:00`);
  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);
  return { start: start.toISOString(), end: end.toISOString() };
}

const card: React.CSSProperties = {
  border: '1px solid var(--theme-elevation-150, #e5e7eb)',
  borderRadius: 8,
  padding: 16,
  background: 'var(--theme-elevation-50, #fafafa)',
};
const h3: React.CSSProperties = { margin: '0 0 12px', fontSize: 15, fontWeight: 600 };
const big: React.CSSProperties = { fontSize: 28, fontWeight: 700, lineHeight: 1.2 };
const muted: React.CSSProperties = { opacity: 0.7, fontSize: 13 };
const link: React.CSSProperties = { fontSize: 13, textDecoration: 'underline' };

export async function Dashboard({ payload, user }: Props) {
  if (!user) return null;
  const roles = ((user as { roles?: string[] | null }).roles ?? []) as string[];
  const isAdmin = roles.includes('admin');
  const scope = (where: Where = {}): Where =>
    isAdmin ? where : { and: [where, { assignedTo: { equals: user.id } }] };
  const opts = { overrideAccess: false, user } as const;

  const { start, end } = todayRange();
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

  let data;
  try {
    const [statusCounts, newLeads, appointments, pendingOrders] = await Promise.all([
      Promise.all(
        LEAD_STATUSES.map((s) =>
          payload.count({ collection: 'leads', where: scope({ status: { equals: s.value } }), ...opts }).then((r) => r.totalDocs),
        ),
      ),
      payload.count({ collection: 'leads', where: scope({ createdAt: { greater_than_equal: weekAgo } }), ...opts }),
      payload.find({
        collection: 'appointments',
        where: scope({ and: [{ scheduledAt: { greater_than_equal: start } }, { scheduledAt: { less_than: end } }] }),
        sort: 'scheduledAt',
        limit: 50,
        depth: 0,
        ...opts,
      }),
      payload.find({
        collection: 'orders',
        where: scope({ paymentStatus: { equals: 'pending' } }),
        pagination: false,
        depth: 0,
        ...opts,
      }),
    ]);
    data = { statusCounts, newLeads: newLeads.totalDocs, appointments: appointments.docs, pendingOrders: pendingOrders.docs };
  } catch (err) {
    payload.logger.error({ err, msg: 'Dashboard query failed' });
    return (
      <div style={{ ...card, marginBottom: 24 }}>
        Không tải được số liệu tổng quan. Vui lòng thử lại.
      </div>
    );
  }

  const pendingTotal = data.pendingOrders.reduce((sum, o) => sum + (Number((o as { total?: number }).total) || 0), 0);
  const timeFmt = new Intl.DateTimeFormat('vi-VN', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });

  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ margin: '0 0 4px', fontSize: 20 }}>Tổng quan bán hàng</h2>
      <p style={{ ...muted, margin: '0 0 16px' }}>
        {isAdmin ? 'Toàn bộ cửa hàng' : 'Chỉ các khách hàng / lịch hẹn / đơn hàng được giao cho bạn'}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        <div style={card}>
          <h3 style={h3}>Khách hàng tiềm năng theo trạng thái</h3>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 6 }}>
            {LEAD_STATUSES.map((s, i) => (
              <li key={s.value} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href={`/admin/collections/leads?where[status][equals]=${s.value}`} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 999, background: s.color, display: 'inline-block' }} />
                  {s.label}
                </a>
                <strong>{data.statusCounts[i]}</strong>
              </li>
            ))}
          </ul>
          <p style={{ margin: '12px 0 0' }}>
            <a href="/admin/collections/leads" style={link}>Xem tất cả →</a>
          </p>
        </div>

        <div style={card}>
          <h3 style={h3}>Khách mới 7 ngày qua</h3>
          <div style={big}>{data.newLeads}</div>
          <p style={{ ...muted, margin: '4px 0 12px' }}>khách hàng tiềm năng mới</p>
          <a href="/admin/collections/leads?sort=-createdAt" style={link}>Xem danh sách →</a>
        </div>

        <div style={card}>
          <h3 style={h3}>Đơn chờ xác nhận thanh toán</h3>
          <div style={big}>{data.pendingOrders.length}</div>
          <p style={{ ...muted, margin: '4px 0 12px' }}>Tổng: {vnd(pendingTotal)}</p>
          <a href="/admin/collections/orders?where[paymentStatus][equals]=pending" style={link}>Xem đơn hàng →</a>
        </div>

        <div style={card}>
          <h3 style={h3}>Lịch hẹn hôm nay ({data.appointments.length})</h3>
          {data.appointments.length === 0 ? (
            <p style={{ ...muted, margin: 0 }}>Không có lịch hẹn nào hôm nay.</p>
          ) : (
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8 }}>
              {data.appointments.map((a) => {
                const appt = a as { id: number | string; customerName?: string; scheduledAt?: string; status?: string };
                return (
                  <li key={appt.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <a href={`/admin/collections/appointments/${appt.id}`}>
                      <strong>{appt.scheduledAt ? timeFmt.format(new Date(appt.scheduledAt)) : '--:--'}</strong>{' '}
                      {appt.customerName}
                    </a>
                    <span style={muted}>{APPOINTMENT_STATUS[appt.status ?? ''] ?? appt.status}</span>
                  </li>
                );
              })}
            </ul>
          )}
          <p style={{ margin: '12px 0 0' }}>
            <a href="/admin/collections/appointments?sort=scheduledAt" style={link}>Xem lịch hẹn →</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
