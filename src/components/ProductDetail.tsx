'use client';
import { useMemo, useState } from 'react';
import { priceParts, STATUS_TONE, vnd, type ProductDetailView, type ProductImage, type ProductVariantView } from '@/lib/product';
import { useBooking } from './Booking';
import CmsImage, { CameraGlyph } from './CmsImage';
import Icon from './Icon';

type Dim = 'size' | 'color' | 'material';
const DIMS: { key: Dim; label: string }[] = [
  { key: 'size', label: 'Kích thước' },
  { key: 'color', label: 'Màu sắc' },
  { key: 'material', label: 'Chất liệu' },
];

type ContactSite = { zalo: string; phone: string; phoneDisplay: string };

/** Giá của biến thể: biến thể có giá riêng → dùng giá đó; không có → kế thừa giá sản phẩm. */
function variantPrice(p: ProductDetailView, v?: ProductVariantView) {
  if (v && v.price !== undefined) return priceParts(v.price, v.salePrice);
  if (v && v.salePrice !== undefined) return priceParts(p.price, v.salePrice);
  return priceParts(p.price, p.salePrice);
}

export default function ProductDetail({ p, site }: { p: ProductDetailView; site: ContactSite }) {
  const { open } = useBooking();
  const [vi, setVi] = useState<number>(p.variants.length ? Math.max(0, p.variants.findIndex((v) => v.inStock)) : -1);

  // Ảnh: ảnh đại diện + bộ ảnh + ảnh riêng của biến thể (không trùng).
  const images = useMemo(() => {
    const list: ProductImage[] = [...p.images];
    for (const v of p.variants) if (v.image && !list.some((x) => x.src === v.image!.src)) list.push(v.image);
    return list;
  }, [p]);
  const initialImg = (() => {
    const v = p.variants[vi];
    const idx = v?.image ? images.findIndex((x) => x.src === v.image!.src) : 0;
    return idx < 0 ? 0 : idx;
  })();
  const [ii, setIi] = useState(initialImg);

  const variant = vi >= 0 ? p.variants[vi] : undefined;
  const code = variant?.code || p.code;
  const { now, was } = variantPrice(p, variant);

  const dims = DIMS.map((d) => ({ ...d, values: [...new Set(p.variants.map((v) => v[d.key]).filter((x): x is string => !!x))] })).filter((d) => d.values.length > 0);

  const choose = (dim: Dim, value: string) => {
    const cur = variant;
    let best = -1;
    let bestScore = -1;
    p.variants.forEach((v, i) => {
      if (v[dim] !== value) return;
      const score = DIMS.filter((d) => d.key !== dim && cur && v[d.key] === cur[d.key]).length * 2 + (v.inStock ? 1 : 0);
      if (score > bestScore) { best = i; bestScore = score; }
    });
    if (best < 0) return;
    setVi(best);
    const img = p.variants[best].image;
    if (img) {
      const idx = images.findIndex((x) => x.src === img.src);
      if (idx >= 0) setIi(idx);
    }
  };

  const main = images[ii];
  const step = (d: number) => setIi((i) => (i + d + images.length) % images.length);

  return (
    <div className="pd">
      <div className="pd-gallery">
        <div className="pd-main">
          {main ? (
            <CmsImage key={main.src} src={main.src} alt={main.alt} sizes="(max-width: 900px) 100vw, 640px" priority />
          ) : (
            <span className="pd-main-empty"><CameraGlyph size={40} /></span>
          )}
          {images.length > 1 && (
            <>
              <button type="button" className="pd-nav pd-nav-prev" onClick={() => step(-1)} aria-label="Ảnh trước"><Icon name="left" size={18} stroke={2} /></button>
              <button type="button" className="pd-nav pd-nav-next" onClick={() => step(1)} aria-label="Ảnh tiếp theo"><Icon name="right" size={18} stroke={2} /></button>
              <span className="pd-count xsmall">{ii + 1} / {images.length}</span>
            </>
          )}
        </div>
        {images.length > 1 && (
          <div className="pd-thumbs" role="list">
            {images.map((im, i) => (
              <button
                key={im.src}
                type="button"
                role="listitem"
                className="pd-thumb"
                aria-current={i === ii}
                aria-label={`Xem ảnh ${i + 1}`}
                onClick={() => setIi(i)}
              >
                <CmsImage src={im.thumb} alt="" sizes="84px" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="pd-info">
        <div className="pd-meta">
          <span className={`tag ${STATUS_TONE[p.status]}`}>{p.status}</span>
          <span className="muted small">Mã <b className="pd-code">{code}</b></span>
        </div>
        <h1 className="h2 pd-title">{p.name}</h1>
        {p.material && <p className="muted pd-material">{variant?.material || p.material}</p>}

        <div className="pd-price" aria-live="polite">
          {now !== undefined ? (
            <>
              <b>{vnd(now)}</b>
              {was !== undefined && <s className="price-old">{vnd(was)}</s>}
              {was !== undefined && <span className="tag tag-terra pd-sale">-{Math.round((1 - now / was) * 100)}%</span>}
            </>
          ) : (
            <b>Liên hệ</b>
          )}
        </div>
        {variant && !variant.inStock && <p className="small pd-note">Phiên bản này tạm hết tại showroom – nhận đặt làm theo yêu cầu.</p>}

        {dims.map((d) => (
          <div key={d.key} className="pd-opt">
            <p className="pd-opt-label small">
              {d.label}{variant?.[d.key] ? <>: <b>{variant[d.key]}</b></> : null}
            </p>
            <div className="chips" role="group" aria-label={d.label}>
              {d.values.map((val) => (
                <button key={val} type="button" className="chip chip-sm" aria-pressed={variant?.[d.key] === val} onClick={() => choose(d.key, val)}>
                  {val}
                </button>
              ))}
            </div>
          </div>
        ))}

        {p.shortDescription && <p className="pd-short">{p.shortDescription}</p>}

        <div className="pd-actions">
          <button type="button" className="btn btn-primary btn-square" onClick={() => open(`${p.name} – ${code}`)}>
            Đặt lịch xem tại showroom
          </button>
          <div className="pd-actions-row">
            <a className="btn btn-ghost btn-sm" href={site.zalo} target="_blank" rel="noopener">Chat Zalo</a>
            <a className="btn btn-ghost btn-sm" href={`tel:${site.phone}`}><Icon name="phone" size={16} /> {site.phoneDisplay}</a>
          </div>
        </div>

        <ul className="pd-perks small">
          <li><Icon name="check" size={16} /> Gỗ tự nhiên, ghi rõ chủng loại gỗ</li>
          <li><Icon name="check" size={16} /> Nhận đặt làm theo kích thước & màu gỗ (3–5 tuần)</li>
          <li><Icon name="check" size={16} /> Miễn phí giao & lắp đặt Quận 2, Thủ Đức</li>
        </ul>
      </div>
    </div>
  );
}
