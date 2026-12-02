import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { localIsoDate } from './date';

describe('localIsoDate', () => {
  const prev = process.env.TZ;
  beforeAll(() => {
    process.env.TZ = 'Asia/Ho_Chi_Minh';
  });
  afterAll(() => {
    process.env.TZ = prev;
  });

  it('giữ đúng ngày khách chọn ở giờ Việt Nam (nửa đêm địa phương)', () => {
    const d = new Date(2026, 11, 3); // 03/12/2026 00:00 giờ VN = 02/12 17:00 UTC
    expect(d.toISOString().slice(0, 10)).toBe('2026-12-02'); // cách cũ: lệch 1 ngày
    expect(localIsoDate(d)).toBe('2026-12-03');
  });

  it('qua tháng / năm', () => {
    expect(localIsoDate(new Date(2026, 11, 31))).toBe('2026-12-31');
    expect(localIsoDate(new Date(2026, 11, 32))).toBe('2027-01-01');
  });
});
