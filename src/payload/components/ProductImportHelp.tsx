import React from 'react';

// Khung hướng dẫn + nút tải file mẫu: hiện ở danh sách "Lịch sử import" và đầu form tạo đợt import.
// Thêm `bar` để dùng dạng thanh gọn trên trang danh sách Sản phẩm.
const box: React.CSSProperties = {
  border: '1px solid var(--theme-elevation-150, #e5e7eb)',
  borderRadius: 8,
  padding: '14px 16px',
  margin: '0 0 20px',
  background: 'var(--theme-elevation-50, #fafafa)',
  fontSize: 13,
  lineHeight: 1.6,
};
const btn: React.CSSProperties = {
  display: 'inline-block',
  padding: '6px 12px',
  borderRadius: 4,
  border: '1px solid var(--theme-elevation-300, #d1d5db)',
  textDecoration: 'none',
  fontWeight: 600,
  marginRight: 8,
};
const primary: React.CSSProperties = { ...btn, background: 'var(--theme-text, #111)', color: 'var(--theme-bg, #fff)', borderColor: 'transparent' };

const TEMPLATE_URL = '/api/product-imports/template';
const CREATE_URL = '/admin/collections/product-imports/create';
const HISTORY_URL = '/admin/collections/product-imports';

// Khi dùng làm field (form tạo đợt import) Payload truyền `path` → ẩn nút "Đợt import mới".
export function ProductImportHelp(props: { path?: string }) {
  const inForm = Boolean(props?.path);
  return (
    <div style={box}>
      <strong>Import sản phẩm từ Excel</strong>
      <ol style={{ margin: '6px 0 10px', paddingLeft: 18 }}>
        <li>
          Tải <b>file mẫu</b>, điền sản phẩm vào sheet <b>SanPham</b> (xem cách điền ở sheet <b>HuongDan</b>, danh mục hợp lệ ở sheet{' '}
          <b>DanhMuc</b>).
        </li>
        <li>
          Tạo đợt import mới, chọn file <b>.xlsx</b>, chọn chế độ rồi bấm Lưu – hệ thống chạy import ngay và ghi lại kết quả từng dòng.
        </li>
        <li>
          Sản phẩm khớp theo <b>Mã sản phẩm</b>: mã đã có → cập nhật (ô trống giữ nguyên), mã mới → tạo mới. Nên chạy <i>Chỉ kiểm tra</i>{' '}
          trước.
        </li>
      </ol>
      <a href={TEMPLATE_URL} style={primary}>
        ⬇ Tải file mẫu (.xlsx)
      </a>
      {!inForm && (
        <a href={CREATE_URL} style={btn}>
          + Đợt import mới
        </a>
      )}
    </div>
  );
}

export function ProductImportBar() {
  return (
    <div style={{ ...box, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', padding: '10px 16px' }}>
      <span style={{ marginRight: 'auto' }}>Thêm / cập nhật nhiều sản phẩm cùng lúc bằng file Excel.</span>
      <a href={CREATE_URL} style={primary}>
        Import từ Excel
      </a>
      <a href={TEMPLATE_URL} style={btn}>
        File mẫu
      </a>
      <a href={HISTORY_URL} style={{ ...btn, marginRight: 0 }}>
        Lịch sử import
      </a>
    </div>
  );
}
