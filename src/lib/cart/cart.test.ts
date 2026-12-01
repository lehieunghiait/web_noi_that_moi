import { describe, expect, it } from 'vitest';
import { EMPTY_CART, addLine, applyQuote, cartCount, cartTotals, clearCart, parseCart, removeLine, setQty, type CartLine } from './cart';
import { MAX_LINES, priceLines, type PricingProduct } from './pricing';

const item = (over: Partial<CartLine> = {}): Omit<CartLine, 'key' | 'qty' | 'error'> => ({
  productId: '1',
  variantCode: 'V1',
  name: 'Giường',
  slug: 'giuong',
  code: 'V1',
  image: '',
  variantLabel: '1m6',
  unitPrice: 10_000_000,
  maxQty: 3,
  ...over,
});

describe('addLine', () => {
  it('thêm mới và gộp cùng biến thể', () => {
    let s = addLine(EMPTY_CART, item(), 1).state;
    s = addLine(s, item(), 1).state;
    expect(s.lines).toHaveLength(1);
    expect(s.lines[0].qty).toBe(2);
    s = addLine(s, item({ variantCode: 'V2', code: 'V2' }), 1).state;
    expect(s.lines).toHaveLength(2);
    expect(cartCount(s)).toBe(3);
  });

  it('không vượt tồn kho', () => {
    const r1 = addLine(EMPTY_CART, item(), 2);
    const r2 = addLine(r1.state, item(), 5);
    expect(r2).toMatchObject({ added: 1, capped: true });
    expect(r2.state.lines[0].qty).toBe(3);
    const r3 = addLine(r2.state, item(), 1);
    expect(r3.added).toBe(0);
    expect(r3.state).toBe(r2.state);
  });

  it('từ chối khi hết hàng', () => {
    const r = addLine(EMPTY_CART, item({ maxQty: 0 }), 1);
    expect(r.rejected).toBe('out-of-stock');
    expect(r.state.lines).toHaveLength(0);
  });

  it('từ chối khi giỏ đầy', () => {
    let s = EMPTY_CART;
    for (let i = 0; i < MAX_LINES; i++) s = addLine(s, item({ productId: String(i) }), 1).state;
    expect(addLine(s, item({ productId: 'x' }), 1).rejected).toBe('cart-full');
  });
});

describe('setQty / removeLine / clearCart', () => {
  it('kẹp số lượng trong [1, maxQty]', () => {
    const s = addLine(EMPTY_CART, item(), 1).state;
    const key = s.lines[0].key;
    expect(setQty(s, key, 10).lines[0].qty).toBe(3);
    expect(setQty(s, key, 0).lines[0].qty).toBe(1);
    expect(setQty(s, key, Number.NaN).lines[0].qty).toBe(1);
    expect(removeLine(s, key).lines).toHaveLength(0);
    expect(clearCart().lines).toHaveLength(0);
  });
});

describe('applyQuote', () => {
  it('cập nhật giá theo server, bỏ sản phẩm ngừng bán, giữ dòng hết hàng kèm lỗi', () => {
    let s = addLine(EMPTY_CART, item({ productId: '1', variantCode: null, code: 'A', unitPrice: 1 }), 2).state;
    s = addLine(s, item({ productId: '2', variantCode: null, code: 'B' }), 1).state;
    s = addLine(s, item({ productId: '3', variantCode: null, code: 'C' }), 1).state;
    const products = new Map<string, PricingProduct>([
      ['1', { id: '1', name: 'Giường mới', slug: 'g', code: 'A', price: 5_000_000, stock: null, variants: [] }],
      ['2', { id: '2', name: 'Bàn', slug: 'b', code: 'B', price: 1_000_000, stock: 0, variants: [] }],
    ]);
    const quoted = priceLines(s.lines, products);
    const next = applyQuote(s, quoted);
    expect(next.lines.map((l) => l.productId)).toEqual(['1', '2']);
    expect(next.lines[0]).toMatchObject({ name: 'Giường mới', unitPrice: 5_000_000, error: undefined });
    expect(next.lines[1].error).toBe('out-of-stock');
    // Dòng lỗi không tính vào tổng.
    expect(cartTotals(next).total).toBe(10_000_000);
  });
});

describe('parseCart', () => {
  it('dữ liệu hỏng → giỏ rỗng', () => {
    expect(parseCart(null)).toBe(EMPTY_CART);
    expect(parseCart('{oops')).toBe(EMPTY_CART);
    expect(parseCart(JSON.stringify({ v: 2, lines: [] }))).toBe(EMPTY_CART);
  });
  it('lọc dòng sai kiểu và kẹp số lượng', () => {
    const raw = JSON.stringify({
      v: 1,
      updatedAt: 5,
      lines: [{ ...item(), key: 'sai', qty: 99 }, { foo: 1 }],
    });
    const s = parseCart(raw);
    expect(s.lines).toHaveLength(1);
    expect(s.lines[0]).toMatchObject({ key: '1::V1', qty: 3 });
  });
});
