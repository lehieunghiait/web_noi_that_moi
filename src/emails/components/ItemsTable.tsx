import * as React from 'react';
import type { EmailLocale, InfoRow, LineItem } from '../types';
import { colors, styles } from './Layout';

const T = {
  vi: { product: 'Sản phẩm', qty: 'SL', price: 'Đơn giá', total: 'Thành tiền' },
  en: { product: 'Item', qty: 'Qty', price: 'Unit price', total: 'Total' },
};

export function ItemsTable({ items, totals, locale }: { items?: LineItem[]; totals?: InfoRow[]; locale: EmailLocale }) {
  if (!items?.length) return null;
  const t = T[locale];
  const right: React.CSSProperties = { textAlign: 'right', whiteSpace: 'nowrap' };
  return (
    <table width="100%" cellPadding={0} cellSpacing={0} role="presentation" style={{ margin: '8px 0 16px', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={styles.th}>{t.product}</th>
          <th style={{ ...styles.th, ...right }}>{t.qty}</th>
          <th style={{ ...styles.th, ...right }}>{t.price}</th>
          <th style={{ ...styles.th, ...right }}>{t.total}</th>
        </tr>
      </thead>
      <tbody>
        {items.map((it, i) => (
          <tr key={i}>
            <td style={styles.td}>{it.name}</td>
            <td style={{ ...styles.td, ...right }}>{it.quantity}</td>
            <td style={{ ...styles.td, ...right }}>{it.unitPrice}</td>
            <td style={{ ...styles.td, ...right }}>{it.lineTotal}</td>
          </tr>
        ))}
        {(totals ?? []).map((r, i, arr) => {
          const last = i === arr.length - 1;
          return (
            <tr key={`t${i}`}>
              <td colSpan={3} style={{ ...styles.td, ...right, borderBottom: 'none', color: colors.muted, fontWeight: last ? 700 : 400 }}>
                {r.label}
              </td>
              <td style={{ ...styles.td, ...right, borderBottom: 'none', fontWeight: last ? 700 : 600, fontSize: last ? '16px' : '14px' }}>{r.value}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
