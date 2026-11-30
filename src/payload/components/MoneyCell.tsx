'use client';
import type { DefaultCellComponentProps } from 'payload';

// Cột tiền trong danh sách admin: "12.500.000 ₫".
export function MoneyCell({ cellData }: DefaultCellComponentProps) {
  if (typeof cellData !== 'number') return <span style={{ opacity: 0.5 }}>—</span>;
  return <span style={{ fontVariantNumeric: 'tabular-nums' }}>{new Intl.NumberFormat('vi-VN').format(cellData)} ₫</span>;
}

export default MoneyCell;
