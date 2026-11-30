import type { Payload, TypedUser, Where } from 'payload';
import React from 'react';
import { Icon, type IconName } from './admin/icons';

type Props = { payload: Payload; user?: TypedUser | null };

// Màu trạng thái dịu, hợp tông gỗ/kem của admin.
const LEAD_STATUSES: { value: string; label: string; color: string }[] = [
  { value: 'new', label: 'Mới', color: '#8B542F' },
  { value: 'contacted', label: 'Đã liên hệ', color: '#B08463' },
  { value: 'booked', label: 'Đã hẹn', color: '#7A8B6F' },
  { value: 'visited', label: 'Đã đến showroom', color: '#C9A27A' },
  { value: 'converted', label: 'Đã chốt', color: '#4F7A5A' },
  { value: 'dropped', label: 'Đã huỷ', color: '#B9AFA4' },
];

const APPOINTMENT_STATUS: Record<string, string> = {
  scheduled: 'Đã đặt',
  confirmed: 'Đã xác nhận',
  visited: 'Đã đến',
  'no-show': 'Không đến',
  cancelled: 'Đã huỷ',
};

const AVAILABILITY: Record<string, string> = {
  'in-stock': 'Có sẵn',
  new: 'Mới về',
  'made-to-order': 'Đặt làm',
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

function greeting() {
  const h = Number(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', hour12: false }).format(new Date()));
  if (h < 11) return 'Chào buổi sáng';
  if (h < 14) return 'Chào buổi trưa';
  if (h < 18) return 'Chào buổi chiều';
  return 'Chào buổi tối';
}

type MediaDoc = { url?: string | null; alt?: string | null; sizes?: { thumbnail?: { url?: string | null }; card?: { url?: string | null } } };
type ProductDoc = {
  id: number | string;
  name?: string;
  code?: string;
  price?: number | null;
  availability?: string;
  _status?: string;
  featuredImage?: MediaDoc | number | string | null;
};

function imageUrl(img: ProductDoc['featuredImage']) {
  if (!img || typeof img !== 'object') return null;
  return img.sizes?.card?.url || img.sizes?.thumbnail?.url || img.url || null;
}

function Kpi({ icon, label, value, hint, href, cta }: { icon: IconName; label: string; value: React.ReactNode; hint?: React.ReactNode; href: string; cta: string }) {
  return (
    <a className="lf-kpi" href={href}>
      <span className="lf-kpi__icon">
        <Icon name={icon} size={20} />
      </span>
      <span className="lf-kpi__label">{label}</span>
      <span className="lf-kpi__value">{value}</span>
      {hint ? <span className="lf-kpi__hint">{hint}</span> : null}
      <span className="lf-kpi__cta">
        {cta} <Icon name="arrowRight" size={14} />
      </span>
    </a>
  );
}

export async function Dashboard({ payload, user }: Props) {
  if (!user) return null;
  const roles = ((user as { roles?: string[] | null }).roles ?? []) as string[];
  const isAdmin = roles.includes('admin');
  const scope = (where: Where = {}): Where => (isAdmin ? where : { and: [where, { assignedTo: { equals: user.id } }] });
  const opts = { overrideAccess: false, user } as const;

  const { start, end } = todayRange();
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();

  let data;
  try {
    const [statusCounts, newLeads, appointments, pendingOrders, products, publishedCount] = await Promise.all([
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
      payload.find({ collection: 'products', sort: '-updatedAt', limit: 6, depth: 1, draft: true, ...opts }),
      payload.count({ collection: 'products', where: { _status: { equals: 'published' } }, ...opts }),
    ]);
    data = {
      statusCounts,
      newLeads: newLeads.totalDocs,
      appointments: appointments.docs,
      pendingOrders: pendingOrders.docs,
      products: products.docs as unknown as ProductDoc[],
      productTotal: products.totalDocs,
      published: publishedCount.totalDocs,
    };
  } catch (err) {
    payload.logger.error({ err, msg: 'Dashboard query failed' });
    return <div className="lf-card lf-dash__error">Không tải được số liệu tổng quan. Vui lòng thử lại.</div>;
  }

  const pendingTotal = data.pendingOrders.reduce((sum, o) => sum + (Number((o as { total?: number }).total) || 0), 0);
  const timeFmt = new Intl.DateTimeFormat('vi-VN', { timeZone: TZ, hour: '2-digit', minute: '2-digit' });
  const today = new Intl.DateTimeFormat('vi-VN', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
  const leadTotal = data.statusCounts.reduce((a, b) => a + b, 0);
  const firstName = ((user as { name?: string }).name ?? '').trim().split(/\s+/).pop() || '';

  return (
    <div className="lf-dash">
      <section className="lf-dash__hero">
        <div className="lf-dash__hero-text">
          <span className="lf-eyebrow">{today}</span>
          <h1>
            {greeting()}
            {firstName ? `, ${firstName}` : ''}
          </h1>
          <p>{isAdmin ? 'Tổng quan hoạt động của toàn bộ showroom hôm nay.' : 'Các khách hàng, lịch hẹn và đơn hàng được giao cho bạn.'}</p>
          <div className="lf-dash__actions">
            {isAdmin ? (
              <a className="lf-btn lf-btn--primary" href="/admin/collections/products/create">
                <Icon name="plus" size={16} /> Thêm sản phẩm
              </a>
            ) : null}
            <a className={`lf-btn ${isAdmin ? 'lf-btn--light' : 'lf-btn--primary'}`} href="/admin/collections/orders/create">
              <Icon name="bag" size={16} /> Tạo đơn hàng
            </a>
            <a className="lf-btn lf-btn--light" href="/admin/collections/appointments/create">
              <Icon name="calendar" size={16} /> Đặt lịch hẹn
            </a>
          </div>
        </div>
        <div className="lf-dash__hero-media" aria-hidden="true" />
      </section>

      <section className="lf-dash__kpis">
        <Kpi icon="userPlus" label="Khách mới 7 ngày" value={data.newLeads} hint="khách hàng tiềm năng" href="/admin/collections/leads?sort=-createdAt" cta="Xem danh sách" />
        <Kpi
          icon="wallet"
          label="Đơn chờ thanh toán"
          value={data.pendingOrders.length}
          hint={`Tổng ${vnd(pendingTotal)}`}
          href="/admin/collections/orders?where[paymentStatus][equals]=pending"
          cta="Xem đơn hàng"
        />
        <Kpi icon="calendar" label="Lịch hẹn hôm nay" value={data.appointments.length} hint="tại showroom" href="/admin/collections/appointments?sort=scheduledAt" cta="Xem lịch hẹn" />
        <Kpi icon="sofa" label="Sản phẩm đang bán" value={data.published} hint={`trên tổng ${data.productTotal} sản phẩm`} href="/admin/collections/products" cta="Quản lý sản phẩm" />
      </section>

      <section className="lf-dash__grid">
        <div className="lf-card">
          <header className="lf-card__head">
            <div>
              <h3>Khách hàng theo trạng thái</h3>
              <p>{leadTotal} khách hàng tiềm năng</p>
            </div>
            <a className="lf-link" href="/admin/collections/leads">
              Xem tất cả <Icon name="arrowRight" size={14} />
            </a>
          </header>
          <div className="lf-pipeline" role="img" aria-label="Tỉ lệ khách hàng theo trạng thái">
            {LEAD_STATUSES.map((s, i) =>
              data.statusCounts[i] ? <span key={s.value} style={{ flexGrow: data.statusCounts[i], background: s.color }} title={`${s.label}: ${data.statusCounts[i]}`} /> : null,
            )}
          </div>
          <ul className="lf-statuslist">
            {LEAD_STATUSES.map((s, i) => (
              <li key={s.value}>
                <a href={`/admin/collections/leads?where[status][equals]=${s.value}`}>
                  <span className="lf-dot" style={{ background: s.color }} />
                  {s.label}
                  <strong>{data.statusCounts[i]}</strong>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lf-card">
          <header className="lf-card__head">
            <div>
              <h3>Lịch hẹn hôm nay</h3>
              <p>{data.appointments.length ? `${data.appointments.length} cuộc hẹn` : 'Chưa có cuộc hẹn'}</p>
            </div>
            <a className="lf-link" href="/admin/collections/appointments?sort=scheduledAt">
              Xem lịch <Icon name="arrowRight" size={14} />
            </a>
          </header>
          {data.appointments.length === 0 ? (
            <div className="lf-empty">
              <Icon name="calendar" size={28} />
              <span>Không có lịch hẹn nào hôm nay.</span>
            </div>
          ) : (
            <ul className="lf-agenda">
              {data.appointments.map((a) => {
                const appt = a as { id: number | string; customerName?: string; phone?: string; scheduledAt?: string; status?: string };
                return (
                  <li key={appt.id}>
                    <a href={`/admin/collections/appointments/${appt.id}`}>
                      <span className="lf-agenda__time">{appt.scheduledAt ? timeFmt.format(new Date(appt.scheduledAt)) : '--:--'}</span>
                      <span className="lf-agenda__who">
                        <strong>{appt.customerName}</strong>
                        {appt.phone ? <small>{appt.phone}</small> : null}
                      </span>
                      <span className={`lf-chip lf-chip--${appt.status ?? 'scheduled'}`}>{APPOINTMENT_STATUS[appt.status ?? ''] ?? appt.status}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {data.products.length ? (
        <section className="lf-card lf-dash__products">
          <header className="lf-card__head">
            <div>
              <h3>Sản phẩm cập nhật gần đây</h3>
              <p>Bấm vào sản phẩm để chỉnh sửa</p>
            </div>
            <a className="lf-link" href="/admin/collections/products?sort=-updatedAt">
              Tất cả sản phẩm <Icon name="arrowRight" size={14} />
            </a>
          </header>
          <div className="lf-products">
            {data.products.map((p) => {
              const src = imageUrl(p.featuredImage);
              return (
                <a key={p.id} className="lf-product" href={`/admin/collections/products/${p.id}`}>
                  <span className="lf-product__img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {src ? <img src={src} alt="" loading="lazy" /> : <Icon name="image" size={28} />}
                    {p._status === 'draft' ? <span className="lf-chip lf-chip--draft">Bản nháp</span> : null}
                  </span>
                  <span className="lf-product__body">
                    <strong>{p.name}</strong>
                    <small>
                      {p.code}
                      {p.availability ? ` · ${AVAILABILITY[p.availability] ?? p.availability}` : ''}
                    </small>
                    <span className="lf-product__price">{typeof p.price === 'number' && p.price > 0 ? vnd(p.price) : 'Liên hệ'}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      ) : null}

      <h2 className="lf-dash__section-title">Quản lý nội dung</h2>
    </div>
  );
}

export default Dashboard;
