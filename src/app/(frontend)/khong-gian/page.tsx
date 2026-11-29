import type { Metadata } from 'next';
import Link from 'next/link';
import BookingButton from '@/components/BookingButton';
import CmsImage from '@/components/CmsImage';
import { withEm } from '@/components/Em';
import Motion from '@/components/Motion';
import { SPACES_DEFAULT } from '@/data/home';
import { slug as toSlug } from '@/data/site';
import { getAllProductCards, getCategories } from '@/lib/catalog';
import { getHomeSections, getNavigationData } from '@/lib/cms';
import { getStyles } from '@/lib/styles';

export const metadata: Metadata = {
  title: 'Không gian – Nội thất Phòng khách, Phòng ăn, Phòng ngủ Gỗ tự nhiên',
  description:
    "Khám phá nội thất gỗ tự nhiên theo từng không gian: phòng khách, phòng ăn, phòng ngủ, phòng làm việc, tủ sơn màu & bàn thờ, phụ kiện trang trí. Showroom Linh's Furniture Thảo Điền, Quận 2.",
  alternates: { canonical: '/khong-gian' },
  openGraph: {
    title: "Khám phá không gian | Linh's Furniture Thảo Điền",
    description: 'Nội thất gỗ tự nhiên phong cách Đông Dương cho từng căn phòng – có sẵn và đặt làm theo kích thước.',
    images: ['/images/cafe727.webp'],
  },
};

// ISR 60 giây.
export const revalidate = 60;

/** Lời giới thiệu ngắn cho từng phòng (theo đường dẫn). Không có → mô tả danh mục trong CMS. */
const ROOM_COPY: Record<string, { lead: string; text: string }> = {
  '/phong-khach': { lead: 'Nơi cả nhà *quây quần*', text: 'Sofa gỗ, bàn cafe mặt đá, kệ tivi dài thấp và console đón khách – những món đồ làm nên nhịp sống mỗi ngày.' },
  '/phong-an': { lead: 'Bữa cơm *ấm cúng*', text: 'Bàn ăn chân xéo vuông hoặc tròn, ghế tựa cong mặt mây, tủ chén cánh kính tay nắm đồng.' },
  '/phong-ngu': { lead: 'Giấc ngủ *an yên*', text: 'Giường gỗ phản nan, giường bốn cột màn voan, tủ đầu giường sọc – gỗ trầm cho căn phòng tĩnh lặng.' },
  '/phong-lam-viec': { lead: 'Góc làm việc *tập trung*', text: 'Bàn chân thanh mảnh vừa căn hộ, kệ sách gỗ sồi nhiều tầng cho sách, cây và kỷ niệm.' },
  '/tu-son-mau': { lead: 'Điểm nhấn *màu sắc* & nơi thờ tự', text: 'Tủ sơn màu cam đỏ, xanh ngọc theo yêu cầu; bàn thờ đứng, tủ thờ gỗ hương đặt làm vừa khít khoảng tường.' },
  '/phu-kien': { lead: 'Những chi tiết *có hồn*', text: 'Đèn gốm men lam, gối nhung may theo màu, tượng gỗ, gương và tranh – lớp hoàn thiện cuối cùng.' },
};

const TONES = ['tone-wood', 'tone-jade', 'tone-sand', 'tone-terra', 'tone-ink', 'tone-sand'];
const pad = (n: number) => String(n).padStart(2, '0');

export default async function KhongGianPage() {
  const [{ mega }, { items: products }, cats, sections, { items: styles }] = await Promise.all([
    getNavigationData(),
    getAllProductCards(),
    getCategories(),
    getHomeSections(),
    getStyles(),
  ]);
  const spacesBlock = sections.find((s) => s.type === 'spaces');
  const spaceItems = spacesBlock?.type === 'spaces' ? spacesBlock.data.items : SPACES_DEFAULT.items;
  const catList = cats ? [...cats.values()] : [];

  const rooms = mega.map((g) => {
    const roomSlug = g.href.replace(/^\/+/, '').split(/[/?#]/)[0];
    const cat = catList.find((c) => c.slug === roomSlug && !c.parentId);
    const space = spaceItems.find((s) => s.href === g.href);
    const subs = g.items.map((it) => {
      const label = typeof it === 'string' ? it : it.label;
      const href = typeof it === 'string' ? `${g.href}/${toSlug(it)}` : it.href || `${g.href}/${toSlug(it.label)}`;
      const last = toSlug(href.split('/').filter(Boolean).pop() || label);
      const sub = catList.find((c) => c.slug === last || c.slug === `${roomSlug}-${last}`);
      const count = sub ? products.filter((p) => p.cats?.includes(sub.slug)).length : 0;
      return { label, href, count };
    });
    const copy = ROOM_COPY[g.href];
    return {
      title: g.title,
      href: g.href,
      img: cat?.image || space?.img || g.img,
      alt: cat?.imageAlt || space?.alt || `Nội thất ${g.title.toLowerCase()} gỗ tự nhiên tại Linh's Furniture`,
      count: products.filter((p) => p.cats?.includes(roomSlug)).length,
      lead: copy?.lead ?? g.title,
      text: copy?.text ?? cat?.description ?? '',
      subs,
      // Ảnh sản phẩm nền trắng (cutout) → không dùng làm ảnh ghép ở hero.
      cutout: !!(space?.cutout || SPACES_DEFAULT.items.find((d) => d.href === g.href)?.cutout),
    };
  });
  const total = products.length;
  const withImg = rooms.filter((r) => r.img);
  const collage = [...withImg.filter((r) => !r.cutout), ...withImg.filter((r) => r.cutout)].slice(0, 3);

  return (
    <Motion className="kg">
      {/* ===== Hero ===== */}
      <header className="kg-hero">
        <div className="wrap kg-hero-in">
          <div className="kg-hero-copy">
            <p className="kicker accent rise" style={{ '--d': '0s' } as React.CSSProperties}>Không gian</p>
            <h1 className="display rise" style={{ '--d': '.08s' } as React.CSSProperties}>
              Mỗi căn phòng, <i>một nhịp sống</i>
            </h1>
            <p className="lead rise" style={{ '--d': '.16s' } as React.CSSProperties}>
              Từ phòng khách đến góc thờ, chọn đồ gỗ theo đúng nơi bạn sẽ đặt nó. {total > 0 && <>Hơn {Math.floor(total / 5) * 5 || total} mẫu có sẵn và đặt làm theo kích thước.</>}
            </p>
            <ol className="kg-index rise" style={{ '--d': '.24s' } as React.CSSProperties}>
              {rooms.map((r, i) => (
                <li key={r.href}>
                  <a href={`#kg-${i + 1}`} className="kg-index-link">
                    <span className="kg-index-n">{pad(i + 1)}</span>
                    <span className="kg-index-name">{r.title}</span>
                    {r.count > 0 && <span className="kg-index-c">{r.count}</span>}
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div className="kg-collage" aria-hidden="true">
            {collage.map((r, i) => (
              <div key={r.href} className={`kg-col kg-col-${i}`} data-m-par={['-0.08', '0.14', '-0.22'][i]}>
                <div className="kg-col-in rise" style={{ '--d': `${0.15 + i * 0.12}s` } as React.CSSProperties}>
                  <CmsImage src={r.img} alt="" sizes="(max-width: 900px) 50vw, 26vw" priority />
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ===== Các phòng: panel sticky chồng lên nhau ===== */}
      <div className="wrap kg-stack" data-m="stack">
        {rooms.map((r, i) => (
          <section key={r.href} id={`kg-${i + 1}`} className="kg-panel" style={{ '--i': i } as React.CSSProperties} aria-labelledby={`kg-h-${i + 1}`}>
            <div className={`kg-panel-in ${TONES[i % TONES.length]}`} data-m-stack-inner>
              <div className="kg-panel-copy">
                <p className="kg-panel-meta">
                  <span>{pad(i + 1)} / {pad(rooms.length)}</span>
                  {r.count > 0 && <span>{r.count} sản phẩm</span>}
                </p>
                <h2 id={`kg-h-${i + 1}`} className="kg-panel-title">
                  <Link href={r.href}>{r.title}</Link>
                </h2>
                <p className="kg-panel-lead">{withEm(r.lead)}</p>
                {r.text && <p className="kg-panel-text">{r.text}</p>}
                {r.subs.length > 0 && (
                  <ul className="kg-subs" aria-label={`Danh mục ${r.title}`}>
                    {r.subs.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="kg-sub">
                          {s.label}
                          {s.count > 0 && <span className="kg-sub-n">{s.count}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                <Link href={r.href} className="kg-panel-cta">Xem {r.title.toLowerCase()}</Link>
              </div>
              <Link href={r.href} className="kg-panel-media" tabIndex={-1} aria-hidden="true">
                <span className="kg-panel-par" data-m-par="0.06">
                  {r.img && <CmsImage src={r.img} alt={r.alt} sizes="(max-width: 900px) 92vw, 50vw" priority={i === 0} />}
                </span>
              </Link>
            </div>
          </section>
        ))}
      </div>

      {/* ===== Chọn theo phong cách ===== */}
      {styles.length > 0 && (
        <section className="wrap section kg-styles">
          <div className="section-head split" data-m="up">
            <div>
              <p className="kicker accent">Hoặc bắt đầu từ</p>
              <h2 className="h2">Một <i>phong cách</i> bạn yêu thích</h2>
            </div>
            <Link href="/phong-cach" className="link-more">Tất cả phong cách</Link>
          </div>
          <div className="kg-style-row" data-m="stagger">
            {styles.map((s) => (
              <Link key={s.slug} href={s.href} className="kg-style card">
                <span className="kg-style-img">
                  {s.img && <CmsImage src={s.img} alt={s.alt} sizes="(max-width: 760px) 50vw, 25vw" />}
                </span>
                <span className="kg-style-name card-title">{s.name}</span>
                <span className="muted small">{s.desc}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ===== CTA ===== */}
      <section className="pc-band kg-band" aria-label="Đặt lịch xem showroom">
        <div className="wrap pc-band-in" data-m="stagger">
          <p className="kicker gold">Đo đạc & tư vấn miễn phí</p>
          <h2 className="h2 h2-light">Gửi mặt bằng, <i>chúng tôi phối cùng bạn</i></h2>
          <p className="pc-band-text">Mang kích thước căn phòng tới showroom 67 Xuân Thủy – chúng tôi gợi ý bố trí, đặt làm theo đúng số đo và giao lắp miễn phí nội khu Quận 2, Thủ Đức.</p>
          <div className="pc-band-actions">
            <BookingButton className="btn btn-primary btn-square" />
            <Link href="/san-pham" className="btn btn-outline-light btn-square">Xem tất cả sản phẩm</Link>
          </div>
        </div>
      </section>
    </Motion>
  );
}
