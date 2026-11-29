import type { Metadata } from 'next';
import Link from 'next/link';
import BookingButton from '@/components/BookingButton';
import CmsImage from '@/components/CmsImage';
import { withEm } from '@/components/Em';
import Motion from '@/components/Motion';
import { getStyles } from '@/lib/styles';

export const metadata: Metadata = {
  title: 'Phong cách Nội thất Gỗ – Đông Dương, Đương đại, Mộc mạc, Tối giản',
  description:
    "Bốn phong cách nội thất gỗ tự nhiên tại Linh's Furniture: Đông Dương, Đương đại, Mộc mạc, Tối giản. Xem đặc trưng, bảng màu, chất liệu và sản phẩm phù hợp – showroom Thảo Điền, Quận 2.",
  alternates: { canonical: '/phong-cach' },
  openGraph: {
    title: "Phong cách nội thất gỗ | Linh's Furniture Thảo Điền",
    description: 'Đông Dương, Đương đại, Mộc mạc, Tối giản – chọn phong cách và xem không gian mẫu cùng sản phẩm phù hợp.',
    images: ['/images/bed4.webp'],
  },
};

// ISR 60 giây.
export const revalidate = 60;

const pad = (n: number) => String(n).padStart(2, '0');
/** Tên file ảnh (ảnh CMS /api/media/file/x.webp và ảnh tĩnh /images/x.webp coi là một). */
const base = (src: string) => src.split(/[?#]/)[0].split('/').pop()?.replace(/-\d+x\d+(?=\.)/, '') ?? src;

export default async function PhongCachPage() {
  const { head, items } = await getStyles();

  return (
    <Motion className="pc">
      {/* ===== Hero ===== */}
      <header className="pc-hero">
        <div className="wrap pc-hero-in">
          <div className="pc-hero-copy">
            <p className="kicker accent rise" style={{ '--d': '0s' } as React.CSSProperties}>{head.kicker}</p>
            <h1 className="display rise" style={{ '--d': '.08s' } as React.CSSProperties}>{withEm(head.heading)}</h1>
            <p className="lead rise" style={{ '--d': '.16s' } as React.CSSProperties}>
              {head.intro} Mỗi phong cách đều bắt đầu từ cùng một chất liệu: gỗ tự nhiên được làm thủ công, chỉ khác cách phối màu, vải và ánh sáng.
            </p>
          </div>
          <div className="pc-hero-arches" aria-hidden="true">
            {items.slice(0, 4).map((s, i) => (
              <div key={s.slug} className="pc-hero-arch" data-m-par={['-0.06', '0.1', '-0.14', '0.06'][i]}>
                <div className="pc-hero-arch-in rise" style={{ '--d': `${0.1 + i * 0.1}s` } as React.CSSProperties}>
                  {s.img && <CmsImage src={s.img} alt="" sizes="(max-width: 900px) 24vw, 12vw" priority />}
                </div>
              </div>
            ))}
          </div>
          <nav className="pc-index" aria-label="Các phong cách">
            {items.map((s, i) => (
              <a key={s.slug} href={`#${s.slug}`} className="pc-index-item rise" style={{ '--d': `${0.2 + i * 0.08}s` } as React.CSSProperties}>
                <span className="pc-index-img">
                  {s.img && <CmsImage src={s.img} alt="" sizes="160px" priority />}
                </span>
                <span className="pc-index-n">{pad(i + 1)}</span>
                <span className="pc-index-name">{s.name}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* ===== Từng phong cách ===== */}
      <div className="pc-rows">
        {items.map((s, i) => {
          const d = s.detail;
          const second = d.gallery.find((g) => base(g.src) !== base(s.img));
          return (
            <section key={s.slug} id={s.slug} className={`wrap pc-row${i % 2 ? ' is-flip' : ''}`} aria-labelledby={`pc-${s.slug}`}>
              <div className="pc-media">
                <Link href={s.href} className="pc-arch" data-m="clip" aria-label={`Xem phong cách ${s.name}`}>
                  <span className="pc-par" data-m-par="0.06">
                    <span className="pc-img" data-m-img>
                      {s.img && <CmsImage src={s.img} alt={s.alt} sizes="(max-width: 900px) 92vw, 46vw" priority={i === 0} />}
                    </span>
                  </span>
                </Link>
                {second && (
                  <div className="pc-float" data-m-par="-0.35" aria-hidden="true">
                    <div className="pc-float-in" data-m="clip" data-m-from="left">
                      <CmsImage src={second.src} alt="" sizes="(max-width: 900px) 40vw, 18vw" />
                    </div>
                  </div>
                )}
              </div>

              <div className="pc-copy">
                <span className="pc-num" aria-hidden="true">{pad(i + 1)}</span>
                <div data-m="stagger">
                  <p className="kicker accent">Phong cách</p>
                  <h2 id={`pc-${s.slug}`} className="h2 pc-name">{s.name}</h2>
                  <p className="pc-headline">{withEm(d.headline)}</p>
                  <p className="pc-intro">{d.intro || s.desc}</p>
                  {d.palette.length > 0 && (
                    <ul className="pc-swatches" aria-label={`Bảng màu ${s.name}`}>
                      {d.palette.map((c) => (
                        <li key={c.hex} title={c.name}>
                          <span className="pc-swatch" style={{ background: c.hex }} aria-hidden="true" />
                          <span className="pc-swatch-name">{c.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {d.materials.length > 0 && (
                    <p className="pc-materials small">
                      {d.materials.map((m) => <span key={m}>{m}</span>)}
                    </p>
                  )}
                  <Link href={s.href} className="btn btn-ghost btn-square pc-cta">Khám phá {s.name}</Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ===== CTA ===== */}
      <section className="pc-band" aria-label="Đặt lịch xem showroom">
        <div className="wrap pc-band-in" data-m="stagger">
          <p className="kicker gold">Chưa chắc mình hợp phong cách nào?</p>
          <h2 className="h2 h2-light">Ghé showroom, <i>chạm tay vào gỗ</i> rồi hãy chọn</h2>
          <p className="pc-band-text">Ở 67 Xuân Thủy, Thảo Điền, các món đồ được bày theo từng góc phong cách. Chúng tôi sẽ cùng bạn phối thử theo mặt bằng căn hộ.</p>
          <div className="pc-band-actions">
            <BookingButton className="btn btn-primary btn-square" />
            <Link href="/khong-gian" className="btn btn-outline-light btn-square">Xem theo không gian</Link>
          </div>
        </div>
      </section>
    </Motion>
  );
}
