// Số điện thoại Việt Nam (dùng chung cho client, API và Payload). Không import Payload ở đây.

/** Dạng chuẩn lưu trong CMS: 10 số, bắt đầu bằng 0. */
export const VN_PHONE = /^0\d{9}$/;

/** Di động VN hợp lệ (đầu 03, 05, 07, 08, 09) – dùng cho form đặt hàng. */
export const VN_MOBILE = /^0[35789]\d{8}$/;

/** Bỏ khoảng trắng, dấu chấm, gạch, ngoặc; đổi +84 / 84 đầu số thành 0. */
export const normalizePhone = (v: unknown) => {
  const s = String(v ?? '').replace(/[\s.\-()]/g, '');
  if (s.startsWith('+84')) return '0' + s.slice(3);
  if (/^84\d{9}$/.test(s)) return '0' + s.slice(2);
  return s;
};
