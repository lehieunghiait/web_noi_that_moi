import { describe, expect, it } from 'vitest';
import { parseIdList, pruneIds, pushRecent, toggleId } from './list';

describe('danh sách id (yêu thích / đã xem)', () => {
  it('parse an toàn', () => {
    expect(parseIdList(null, 12)).toEqual([]);
    expect(parseIdList('{bad', 12)).toEqual([]);
    expect(parseIdList('[1,"2","2","x",null]', 12)).toEqual(['1', '2']);
    expect(parseIdList('["1","2","3"]', 2)).toEqual(['1', '2']);
  });
  it('toggle yêu thích', () => {
    expect(toggleId(['1'], '2', 10)).toEqual(['2', '1']);
    expect(toggleId(['2', '1'], '2', 10)).toEqual(['1']);
  });
  it('đã xem: tối đa 12, mới nhất lên đầu, không trùng', () => {
    const many = Array.from({ length: 12 }, (_, i) => String(i + 1));
    const next = pushRecent(many, '5', 12);
    expect(next[0]).toBe('5');
    expect(next).toHaveLength(12);
    expect(new Set(next).size).toBe(12);
    expect(pushRecent(many, '99', 12)).toHaveLength(12);
    expect(pushRecent(many, '99', 12).includes('12')).toBe(false);
  });
  it('bỏ sản phẩm đã xoá', () => {
    const l = ['1', '2', '3'];
    expect(pruneIds(l, ['3', '1'])).toEqual(['1', '3']);
    expect(pruneIds(l, ['1', '2', '3'])).toBe(l);
  });
});
