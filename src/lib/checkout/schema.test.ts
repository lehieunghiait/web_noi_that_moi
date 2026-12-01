import { describe, expect, it } from 'vitest';
import { checkoutSchema, customerSchema, fieldErrors } from './schema';

const valid = {
  name: '  Nguyễn   Văn A ',
  phone: '+84 912 345 678',
  email: 'A@Example.com',
  address: '67 Xuân Thủy, Thảo Điền, TP Thủ Đức',
  paymentMethod: 'cod',
};

describe('customerSchema', () => {
  it('chuẩn hoá tên, SĐT, email', () => {
    const r = customerSchema.parse(valid);
    expect(r).toMatchObject({ name: 'Nguyễn Văn A', phone: '0912345678', email: 'a@example.com' });
    expect(r.note).toBeUndefined();
  });

  it.each(['0912345678', '0312345678', '0587654321', '0701234567', '0812345678', '84912345678', '091.234.5678'])('SĐT hợp lệ: %s', (phone) => {
    expect(customerSchema.safeParse({ ...valid, phone }).success).toBe(true);
  });

  it.each(['', '091234567', '09123456789', '0112345678', '0412345678', '0212345678', 'abc'])('SĐT không hợp lệ: "%s"', (phone) => {
    const r = customerSchema.safeParse({ ...valid, phone });
    expect(r.success).toBe(false);
    if (!r.success) expect(fieldErrors(r.error).phone).toBe(phone ? 'phone' : 'required');
  });

  it('email bỏ trống được, sai định dạng thì báo lỗi', () => {
    expect(customerSchema.parse({ ...valid, email: '' }).email).toBeUndefined();
    const r = customerSchema.safeParse({ ...valid, email: 'khong-phai-email' });
    expect(r.success).toBe(false);
    if (!r.success) expect(fieldErrors(r.error)).toEqual({ email: 'email' });
  });

  it('báo mã lỗi theo từng trường', () => {
    const r = customerSchema.safeParse({ name: 'A', phone: '', address: 'ngắn', paymentMethod: 'momo' });
    expect(r.success).toBe(false);
    if (!r.success) expect(fieldErrors(r.error)).toEqual({ name: 'tooShort', phone: 'required', address: 'tooShort', paymentMethod: 'payment' });
    const empty = customerSchema.safeParse({ name: '  ', phone: '0912345678', address: '', paymentMethod: 'cod' });
    if (!empty.success) expect(fieldErrors(empty.error)).toEqual({ name: 'required', address: 'required' });
    expect(empty.success).toBe(false);
  });
});

describe('checkoutSchema', () => {
  const base = { ...valid, checkoutKey: 'a'.repeat(32), expectedTotal: 1000, lines: [{ productId: '1', qty: 1 }] };
  it('hợp lệ', () => {
    const r = checkoutSchema.parse(base);
    expect(r.locale).toBe('vi');
    expect(r.lines[0].variantCode).toBeNull();
  });
  it('chặn số lượng / số dòng / khoá bất thường', () => {
    expect(checkoutSchema.safeParse({ ...base, lines: [] }).success).toBe(false);
    expect(checkoutSchema.safeParse({ ...base, lines: [{ productId: '1', qty: 0 }] }).success).toBe(false);
    expect(checkoutSchema.safeParse({ ...base, lines: [{ productId: '1', qty: 1.5 }] }).success).toBe(false);
    expect(checkoutSchema.safeParse({ ...base, lines: [{ productId: '1', qty: 21 }] }).success).toBe(false);
    expect(checkoutSchema.safeParse({ ...base, checkoutKey: 'short' }).success).toBe(false);
    expect(checkoutSchema.safeParse({ ...base, expectedTotal: -1 }).success).toBe(false);
  });
  it('bỏ qua mọi trường giá client gửi lên (không có trong schema)', () => {
    const r = checkoutSchema.parse({ ...base, lines: [{ productId: '1', qty: 1, unitPrice: 1 }], total: 1 });
    expect(r.lines[0]).not.toHaveProperty('unitPrice');
    expect(r).not.toHaveProperty('total');
  });
});
