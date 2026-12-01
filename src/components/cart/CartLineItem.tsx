'use client';
import Link from '@/components/i18n/Link';
import type { CartLine } from '@/lib/cart/cart';
import { formatVnd } from '@/lib/cart/i18n';
import CmsImage, { CameraGlyph } from '../CmsImage';
import Icon from '../Icon';
import { useCart } from './CartProvider';
import QtyStepper from './QtyStepper';

/** Một dòng hàng (mini-cart + trang giỏ hàng). */
export default function CartLineItem({ line, compact, onNavigate }: { line: CartLine; compact?: boolean; onNavigate?: () => void }) {
  const { t, locale, setQty, remove } = useCart();
  const href = line.slug ? `/san-pham/${line.slug}` : '#';
  const err = line.error ? t.lineError[line.error] : '';
  const low = !line.error && line.maxQty > 0 && line.maxQty <= 3;
  return (
    <li className={`cline${compact ? ' cline-compact' : ''}${line.error ? ' cline-error' : ''}`}>
      <Link href={href} className="cline-img" onClick={onNavigate} tabIndex={-1} aria-hidden="true">
        {line.image ? <CmsImage src={line.image} alt="" sizes="96px" /> : <CameraGlyph size={22} />}
      </Link>
      <div className="cline-body">
        <div className="cline-top">
          <div className="cline-info">
            <Link href={href} className="cline-name" onClick={onNavigate}>{line.name}</Link>
            <p className="cline-meta muted xsmall">{[line.variantLabel, line.code].filter(Boolean).join(' · ')}</p>
          </div>
          <button type="button" className="icon-btn sm cline-remove" aria-label={t.removeItem(line.name)} onClick={() => remove(line.key)}>
            <Icon name="close" size={16} stroke={1.8} />
          </button>
        </div>
        {err && <p className="cline-err xsmall" role="alert">{err}</p>}
        {low && <p className="cline-low xsmall">{t.onlyLeft(line.maxQty)}</p>}
        <div className="cline-bottom">
          <QtyStepper size="sm" value={line.qty} max={line.maxQty || 1} disabled={line.error === 'out-of-stock'} onChange={(n) => setQty(line.key, n)} />
          <div className="cline-price">
            {!compact && line.qty > 1 && <span className="muted xsmall">{formatVnd(line.unitPrice, locale)} × {line.qty}</span>}
            <b>{formatVnd(line.unitPrice * line.qty, locale)}</b>
            {line.wasPrice !== undefined && <s className="price-old muted xsmall">{formatVnd(line.wasPrice * line.qty, locale)}</s>}
          </div>
        </div>
      </div>
    </li>
  );
}
