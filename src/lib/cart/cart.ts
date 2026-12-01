// Trạng thái giỏ hàng phía client (thuần, không phụ thuộc React) + các thao tác bất biến.
import { MAX_LINES, MAX_QTY_PER_LINE, computeTotals, lineKey, type PricedLine } from './pricing';

/** Một dòng trong giỏ: khoá sản phẩm/biến thể + bản chụp thông tin để hiển thị (giá thật do server tính lại). */
export type CartLine = {
  key: string;
  productId: string;
  variantCode: string | null;
  qty: number;
  name: string;
  slug: string;
  code: string;
  image: string;
  variantLabel: string;
  unitPrice: number;
  wasPrice?: number;
  maxQty: number;
  /** Lỗi mới nhất server báo (hết hàng, đổi giá...). */
  error?: PricedLine['error'];
};

export type CartState = { v: 1; lines: CartLine[]; updatedAt: number };

export const EMPTY_CART: CartState = { v: 1, lines: [], updatedAt: 0 };

const clampQty = (qty: number, maxQty: number) =>
  Math.max(1, Math.min(Math.floor(Number.isFinite(qty) ? qty : 1), Math.max(1, Math.min(maxQty, MAX_QTY_PER_LINE))));

export type AddResult = { state: CartState; added: number; capped: boolean; rejected?: 'out-of-stock' | 'cart-full' };

/** Thêm vào giỏ (gộp nếu đã có cùng sản phẩm + biến thể), không vượt tồn kho. */
export function addLine(state: CartState, item: Omit<CartLine, 'key' | 'qty' | 'error'>, qty: number, now = Date.now()): AddResult {
  if (item.maxQty <= 0) return { state, added: 0, capped: false, rejected: 'out-of-stock' };
  const key = lineKey(item.productId, item.variantCode);
  const existing = state.lines.find((l) => l.key === key);
  if (!existing && state.lines.length >= MAX_LINES) return { state, added: 0, capped: false, rejected: 'cart-full' };

  const want = Math.max(1, Math.floor(qty) || 1);
  const before = existing?.qty ?? 0;
  const limit = Math.min(item.maxQty, MAX_QTY_PER_LINE);
  const next = Math.min(before + want, limit);
  const added = next - before;
  if (added <= 0) return { state, added: 0, capped: true };

  const line: CartLine = { ...item, key, qty: next };
  const lines = existing ? state.lines.map((l) => (l.key === key ? { ...existing, ...line } : l)) : [...state.lines, line];
  return { state: { ...state, lines, updatedAt: now }, added, capped: before + want > limit };
}

export function setQty(state: CartState, key: string, qty: number, now = Date.now()): CartState {
  const lines = state.lines.map((l) => (l.key === key ? { ...l, qty: clampQty(qty, l.maxQty) } : l));
  return { ...state, lines, updatedAt: now };
}

export function removeLine(state: CartState, key: string, now = Date.now()): CartState {
  return { ...state, lines: state.lines.filter((l) => l.key !== key), updatedAt: now };
}

export const clearCart = (now = Date.now()): CartState => ({ v: 1, lines: [], updatedAt: now });

/**
 * Cập nhật giỏ theo báo giá mới của server: giá, tên, ảnh, tồn kho. Sản phẩm không còn bán bị bỏ;
 * dòng hết hàng / thiếu hàng được giữ kèm lỗi để khách tự chỉnh.
 */
export function applyQuote(state: CartState, priced: PricedLine[], now = Date.now()): CartState {
  const byKey = new Map(priced.map((p) => [p.key, p]));
  const lines: CartLine[] = [];
  for (const l of state.lines) {
    const p = byKey.get(l.key);
    if (!p) {
      lines.push(l);
      continue;
    }
    if (p.error === 'not-found' || p.error === 'variant-not-found' || p.error === 'variant-required' || p.error === 'no-price') continue;
    lines.push({
      ...l,
      name: p.name || l.name,
      slug: p.slug || l.slug,
      code: p.code || l.code,
      image: p.image || l.image,
      variantLabel: p.variantLabel,
      unitPrice: p.unitPrice,
      wasPrice: p.wasPrice,
      maxQty: p.maxQty,
      error: p.error,
    });
  }
  return { ...state, lines, updatedAt: now };
}

export const cartCount = (state: CartState) => state.lines.reduce((n, l) => n + l.qty, 0);
export const cartTotals = (state: CartState) => computeTotals(state.lines);

/** Đọc dữ liệu từ localStorage một cách an toàn (dữ liệu hỏng / phiên bản cũ → giỏ rỗng). */
export function parseCart(raw: string | null): CartState {
  if (!raw) return EMPTY_CART;
  try {
    const data = JSON.parse(raw) as Partial<CartState>;
    if (data?.v !== 1 || !Array.isArray(data.lines)) return EMPTY_CART;
    const lines = data.lines
      .filter(
        (l): l is CartLine =>
          !!l &&
          typeof l.productId === 'string' &&
          typeof l.name === 'string' &&
          typeof l.qty === 'number' &&
          typeof l.unitPrice === 'number' &&
          typeof l.maxQty === 'number',
      )
      .slice(0, MAX_LINES)
      .map((l) => ({ ...l, key: lineKey(l.productId, l.variantCode), variantCode: l.variantCode || null, qty: clampQty(l.qty, l.maxQty || MAX_QTY_PER_LINE) }));
    return { v: 1, lines, updatedAt: typeof data.updatedAt === 'number' ? data.updatedAt : 0 };
  } catch {
    return EMPTY_CART;
  }
}
