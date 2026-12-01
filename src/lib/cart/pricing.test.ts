import { describe, expect, it } from 'vitest';
import { MAX_QTY_PER_LINE, computeTotals, lineKey, maxOrderable, mergeLines, priceLines, type PricingProduct } from './pricing';

const bed: PricingProduct = {
  id: '1',
  name: 'Giường gỗ',
  slug: 'giuong-go',
  code: 'C780',
  price: 20_000_000,
  salePrice: 18_000_000,
  stock: null,
  image: '/a.webp',
  variants: [
    { code: 'C780-16', size: '1m6', color: 'Nâu', price: 20_000_000, salePrice: null, inStock: true, stock: 3 },
    { code: 'C780-18', size: '1m8', color: 'Nâu', price: 24_000_000, salePrice: 22_000_000, inStock: true, stock: null },
    { code: 'C780-20', size: '2m', inStock: false, stock: 10 },
    { code: 'C780-KM', size: '1m6', salePrice: 15_000_000, inStock: true },
  ],
};
const table: PricingProduct = { id: '2', name: 'Bàn ăn', slug: 'ban-an', code: 'C852', price: 9_500_000, stock: 2, variants: [] };
const contact: PricingProduct = { id: '3', name: 'Tủ đặt làm', slug: 'tu', code: 'C819', price: null, variants: [] };
const products = new Map([bed, table, contact].map((p) => [p.id, p]));

describe('maxOrderable', () => {
  it('không theo dõi tồn kho → giới hạn mỗi dòng', () => {
    expect(maxOrderable({ stock: null })).toBe(MAX_QTY_PER_LINE);
    expect(maxOrderable({}, { inStock: true })).toBe(MAX_QTY_PER_LINE);
  });
  it('theo tồn kho, không âm', () => {
    expect(maxOrderable({ stock: 2 })).toBe(2);
    expect(maxOrderable({ stock: -1 })).toBe(0);
    expect(maxOrderable({ stock: 999 })).toBe(MAX_QTY_PER_LINE);
  });
  it('biến thể tắt "Còn hàng" → 0 dù còn số lượng', () => {
    expect(maxOrderable({}, { inStock: false, stock: 10 })).toBe(0);
  });
});

describe('priceLines', () => {
  it('dùng giá khuyến mãi khi thấp hơn giá gốc', () => {
    const [line] = priceLines([{ productId: '1', variantCode: 'C780-18', qty: 2 }], products);
    expect(line.error).toBeUndefined();
    expect(line.unitPrice).toBe(22_000_000);
    expect(line.wasPrice).toBe(24_000_000);
    expect(line.lineTotal).toBe(44_000_000);
    expect(line.variantLabel).toBe('Nâu · 1m8');
  });

  it('biến thể chỉ có giá KM → so với giá sản phẩm', () => {
    const [line] = priceLines([{ productId: '1', variantCode: 'C780-KM', qty: 1 }], products);
    expect(line.unitPrice).toBe(15_000_000);
    expect(line.wasPrice).toBe(20_000_000);
  });

  it('sản phẩm không biến thể dùng giá sản phẩm', () => {
    const [line] = priceLines([{ productId: '2', qty: 2 }], products);
    expect(line).toMatchObject({ unitPrice: 9_500_000, lineTotal: 19_000_000, maxQty: 2 });
  });

  it('báo lỗi: không tồn tại, thiếu biến thể, biến thể lạ, báo giá, hết hàng, vượt tồn kho', () => {
    const lines = priceLines(
      [
        { productId: '999', qty: 1 },
        { productId: '1', qty: 1 },
        { productId: '1', variantCode: 'XX', qty: 1 },
        { productId: '3', qty: 1 },
        { productId: '1', variantCode: 'C780-20', qty: 1 },
        { productId: '1', variantCode: 'C780-16', qty: 4 },
      ],
      products,
    );
    expect(lines.map((l) => l.error)).toEqual(['not-found', 'variant-required', 'variant-not-found', 'no-price', 'out-of-stock', 'insufficient-stock']);
    expect(lines.every((l) => l.lineTotal === 0)).toBe(true);
  });

  it('gộp dòng trùng trước khi kiểm tra tồn kho (client gửi tách dòng để lách giới hạn)', () => {
    const lines = priceLines(
      [
        { productId: '2', qty: 1 },
        { productId: '2', qty: 2 },
      ],
      products,
    );
    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatchObject({ qty: 3, error: 'insufficient-stock' });
  });
});

describe('computeTotals', () => {
  it('cộng các dòng hợp lệ, bỏ dòng lỗi', () => {
    const lines = priceLines(
      [
        { productId: '1', variantCode: 'C780-18', qty: 1 },
        { productId: '2', qty: 1 },
        { productId: '1', variantCode: 'C780-20', qty: 1 },
      ],
      products,
    );
    expect(computeTotals(lines)).toEqual({ itemCount: 2, subtotal: 31_500_000, shippingFee: 0, total: 31_500_000 });
  });
  it('làm tròn đơn giá lẻ và cộng phí vận chuyển', () => {
    expect(computeTotals([{ qty: 3, unitPrice: 1000.4 }], 50_000)).toEqual({ itemCount: 3, subtotal: 3000, shippingFee: 50_000, total: 53_000 });
  });
  it('giỏ rỗng = 0', () => {
    expect(computeTotals([])).toEqual({ itemCount: 0, subtotal: 0, shippingFee: 0, total: 0 });
  });
});

describe('mergeLines / lineKey', () => {
  it('khoá theo sản phẩm + biến thể', () => {
    expect(lineKey('1', 'A')).toBe('1::A');
    expect(lineKey('1', null)).toBe(lineKey('1', ''));
    expect(mergeLines([{ productId: '1', variantCode: 'A', qty: 1 }, { productId: '1', variantCode: 'B', qty: 1 }, { productId: '1', variantCode: 'A', qty: 2 }])).toEqual([
      { productId: '1', variantCode: 'A', qty: 3 },
      { productId: '1', variantCode: 'B', qty: 1 },
    ]);
  });
});
