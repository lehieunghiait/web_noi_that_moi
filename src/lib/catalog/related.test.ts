import { describe, expect, it } from 'vitest';
import { pickRelated, relatedScore, type RelatedCandidate } from './related';

const p = (id: string, o: Partial<RelatedCandidate> = {}): RelatedCandidate => ({
  id, categoryIds: [], collectionIds: [], materials: [], priceMin: null, inStock: true, popularity: 0, ...o,
});

describe('sản phẩm liên quan (tự gợi ý)', () => {
  const base = p('1', { categoryIds: ['ban-an'], collectionIds: ['dong-duong'], materials: ['go-cam-xe'], priceMin: 20_000_000 });

  it('không chung gì → 0 điểm', () => {
    expect(relatedScore(base, p('9', { priceMin: 20_000_000 }))).toBe(0);
  });

  it('bộ sưu tập > danh mục > chất liệu; giá gần được cộng điểm', () => {
    expect(relatedScore(base, p('2', { collectionIds: ['dong-duong'] }))).toBe(4);
    expect(relatedScore(base, p('3', { categoryIds: ['ban-an'] }))).toBe(3);
    expect(relatedScore(base, p('4', { materials: ['go-cam-xe'], priceMin: 22_000_000 }))).toBe(4);
    expect(relatedScore(base, p('5', { materials: ['go-cam-xe'], priceMin: 30_000_000 }))).toBe(3);
  });

  it('loại chính nó, hết hàng; xếp theo điểm (giá gần cộng điểm) rồi độ phổ biến; tối đa 4', () => {
    const list = [
      p('1', { categoryIds: ['ban-an'] }),
      p('2', { categoryIds: ['ban-an'], inStock: false }),
      p('3', { categoryIds: ['ban-an'], popularity: 1 }),
      p('4', { categoryIds: ['ban-an'], popularity: 5 }),
      p('5', { collectionIds: ['dong-duong'], categoryIds: ['ban-an'] }),
      p('6', { materials: ['go-cam-xe'] }),
      p('7', { materials: ['go-cam-xe'], priceMin: 19_000_000 }),
      p('8'),
    ];
    expect(pickRelated(base, list)).toEqual(['5', '7', '4', '3']);
  });
});
