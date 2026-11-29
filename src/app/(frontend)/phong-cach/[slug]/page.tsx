import type { Metadata } from 'next';
import Link from 'next/link';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import BookingButton from '@/components/BookingButton';
import CmsImage from '@/components/CmsImage';
import { withEm } from '@/components/Em';
import Motion from '@/components/Motion';
import ProductGrid from '@/components/ProductGrid';
import { MEGA } from '@/data/site';
import { STYLE_DETAILS, productsForStyle } from '@/data/styles';
import { getAllProductCards } from '@/lib/catalog';
import { getStyle } from '@/lib/styles';

// ISR 60 giây.
export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return STYLE_DETAILS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = await getStyle(decodeURIComponent(slug));
  if (!found) return {};
  const { style } = found;
  const title = `Phong cách ${style.name} – Nội thất gỗ tự nhiên`;
  const description = `${style.detail.intro || style.desc} Xem bảng màu, chất liệu, gợi ý phối trong căn hộ và sản phẩm phong cách ${style.name} tại showroom Thảo Điền, Quận 2.`;
  return {
    title,
    description,
    alternates: { canonical: `/phong-cach/${style.slug}` },
    openGraph: { title: `${title} | Linh's Furniture`, description, ...(style.img ? { images: [style.img] } : {}) },
  };
}

const ROOM_GROUPS = MEGA.map((m) => ({ slug: m.href.replace(/^\//, ''), title: m.title }));

export default async function StyleDetailPage({ params }: Props) {
  const { slug } = await params;
  const found = await getStyle(decodeURIComponent(slug));
  if (!found) notFound();
  const { style, others } = found;
  const d = style.detail;

  const { isEnabled: draft } = await draftMode();
  const { items: all } = await getAllProductCards(draft);
  const products = productsForStyle(d, all);

  // Dải ảnh: lặp lại cho đủ dài để trượt ngang không lộ khoảng trống.
  const file = (src: string) => src.split(/[?#]/)[0].split('/').pop();
  const shots = d.gallery.length > 2 ? d.gallery.filter((g) => file(g.src) !== file(style.img)) : d.gallery;
  const strip = shots.length ? Array.from({ length: Math.max(6, shots.length) }, (_, i) => shots[i % shots.length]) : [];

  return (
    <Motion className="sd">
      {/* ===== Hero ===== */}
      <header className="sd-hero">
        <div className="sd-hero-media" data-m-par="0.08">
          {style.img && <CmsImage src={style.img} alt={style.alt} sizes="100vw" priority />}
        </div>
        <div className="sd-hero-veil" />
        <div className="wrap sd-hero-in">
          <nav className="crumbs small sd-crumbs rise" aria-label="Breadcrumb" style={{ '--d': '0s' } as React.CSSProperties}>
            <Link href="/">Trang chủ</Link> / <Link href="/phong-cach">Phong cách</Link> / <span aria-current="page">{style.name}</span>
          </nav>
          <p className="kicker gold rise" style={{ '--d': '.06s' } as React.CSSProperties}>Phong cách</p>
          <h1 className="display sd-title rise" style={{ '--d': '.12s' } as React.CSSProperties}>{style.name}</h1>
          <p className="sd-headline rise" style={{ '--d': '.2s' } as React.CSSProperties}>{withEm(d.headline)}</p>
        </div>
      </header>

      {/* ===== Câu chuyện + bảng màu ===== */}
      <section className="wrap section sd-story">
        <div className="sd-story-copy" data-m="stagger">
          <p className="kicker accent">Tinh thần</p>
          <h2 className="h2">{d.intro || style.desc}</h2>
          {d.story.map((p, i) => <p key={i} className="sd-p">{p}</p>)}
        </div>
        {(d.palette.length > 0 || d.materials.length > 0) && (
          <aside className="sd-aside" aria-label="Bảng màu và chất liệu">
            {d.palette.length > 0 && (
              <>
                <p className="kicker small">Bảng màu</p>
                <ul className="sd-palette" data-m="stagger">
                  {d.palette.map((c) => (
                    <li key={c.hex}>
                      <span className="sd-chip" style={{ background: c.hex }} aria-hidden="true" />
                      <span className="sd-chip-name">{c.name}</span>
                      <span className="sd-chip-hex muted xsmall">{c.hex}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {d.materials.length > 0 && (
              <>
                <p className="kicker small sd-aside-k">Chất liệu</p>
                <ul className="sd-materials" data-m="stagger">
                  {d.materials.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </>
            )}
          </aside>
        )}
      </section>

      {/* ===== Dải ảnh mood ===== */}
      {strip.length > 0 && (
        <section className="sd-strip" aria-label={`Hình ảnh phong cách ${style.name}`}>
          <div className="sd-strip-track" data-m-drift="-18">
            {strip.map((g, i) => (
              <figure key={`${g.src}-${i}`} className={`sd-shot sd-shot-${i % 3}`} data-m="clip">
                <span className="sd-shot-img" data-m-img>
                  <CmsImage src={g.src} alt={i < shots.length ? g.alt : ''} sizes="(max-width: 760px) 70vw, 30vw" position={g.pos} />
                </span>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* ===== Đặc trưng ===== */}
      {d.traits.length > 0 && (
        <section className="wrap section sd-traits-wrap">
          <div className="section-head" data-m="up">
            <p className="kicker accent">Đặc trưng</p>
            <h2 className="h2">Nhận ra <i>{style.name}</i> qua bốn điều</h2>
          </div>
          <ol className="sd-traits" data-m="stagger">
            {d.traits.map((t, i) => (
              <li key={t.title} className="sd-trait">
                <span className="sd-trait-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="sd-trait-line" data-m="line" aria-hidden="true" />
                <h3 className="sd-trait-title">{t.title}</h3>
                <p className="muted">{t.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* ===== Phối trong căn hộ ===== */}
      {d.tips.length > 0 && (
        <section className="band section-band sd-tips-band">
          <div className="wrap sd-tips">
            <div className="sd-tips-head">
              <div className="sd-tips-sticky" data-m="up">
                <p className="kicker accent">Gợi ý phối</p>
                <h2 className="h2">Đưa <i>{style.name}</i> vào căn hộ của bạn</h2>
                {d.gallery[1] && (
                  <div className="sd-tips-img" data-m="clip">
                    <span className="sd-shot-img" data-m-img>
                      <CmsImage src={d.gallery[1].src} alt={d.gallery[1].alt} sizes="(max-width: 900px) 92vw, 36vw" />
                    </span>
                  </div>
                )}
              </div>
            </div>
            <ol className="sd-tip-list" data-m="stagger">
              {d.tips.map((t, i) => (
                <li key={i} className="sd-tip">
                  <span className="sd-tip-n" aria-hidden="true">{i + 1}</span>
                  <p>{t}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ===== Sản phẩm ===== */}
      <section className="wrap section sd-products">
        <div className="section-head split" data-m="up">
          <div>
            <p className="kicker accent">Sản phẩm</p>
            <h2 className="h2">Món đồ mang tinh thần <i>{style.name}</i></h2>
          </div>
          <Link href="/san-pham" className="link-more">Tất cả sản phẩm</Link>
        </div>
        {products.length ? (
          <ProductGrid items={products} groups={ROOM_GROUPS} groupLabel="Lọc theo không gian" />
        ) : (
          <p className="muted">Các mẫu cho phong cách này đang được cập nhật. Ghé showroom 67 Xuân Thủy, Thảo Điền để xem trực tiếp.</p>
        )}
      </section>

      {/* ===== CTA đặt lịch ===== */}
      <section className="sd-cta" aria-label="Đặt lịch xem showroom">
        <div className="sd-cta-media" data-m-par="0.08" aria-hidden="true">
          {(d.gallery[2] ?? d.gallery[0]) && <CmsImage src={(d.gallery[2] ?? d.gallery[0]).src} alt="" sizes="100vw" />}
        </div>
        <div className="wrap sd-cta-in" data-m="stagger">
          <p className="kicker gold">Showroom Thảo Điền</p>
          <h2 className="h2 h2-light">Xem tận nơi góc <i>{style.name}</i></h2>
          <p className="pc-band-text">Đặt lịch để chúng tôi chuẩn bị sẵn những món hợp phong cách và mẫu gỗ, màu sơn, vải cho bạn chọn.</p>
          <div className="pc-band-actions">
            <BookingButton className="btn btn-primary btn-square" />
            <Link href="/lien-he" className="btn btn-outline-light btn-square">Địa chỉ & giờ mở cửa</Link>
          </div>
        </div>
      </section>

      {/* ===== Phong cách khác ===== */}
      {others.length > 0 && (
        <section className="wrap section sd-others">
          <div className="section-head center" data-m="up">
            <p className="kicker accent">Khám phá thêm</p>
            <h2 className="h2">Những <i>phong cách</i> khác</h2>
          </div>
          <div className="styles sd-others-grid rail" data-m="stagger">
            {others.map((o) => (
              <Link key={o.slug} href={o.href} className="style card">
                <span className="style-arch">
                  {o.img && <CmsImage src={o.img} alt={o.alt} sizes="(max-width: 760px) 72vw, 30vw" />}
                </span>
                <span className="style-name card-title">{o.name}</span>
                <span className="muted small center-text">{o.desc}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </Motion>
  );
}
