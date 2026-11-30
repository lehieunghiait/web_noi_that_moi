import React from 'react';

// Khung hướng dẫn + nút tải file mẫu: hiện ở danh sách "Lịch sử import" và đầu form tạo đợt import.
// Thêm `bar` để dùng dạng thanh gọn trên trang danh sách Sản phẩm.
const box: React.CSSProperties = {
  border: '1px solid var(--lf-line, #e5e7eb)',
  borderRadius: 'var(--lf-radius, 8px)',
  padding: '14px 18px',
  margin: '0 0 20px',
  background: 'var(--lf-surface, #fff)',
  boxShadow: 'var(--lf-shadow-xs)',
  fontSize: 13.5,
  lineHeight: 1.6,
};
const btn: React.CSSProperties = {
  display: 'inline-block',
  padding: '8px 14px',
  borderRadius: 'var(--lf-radius-sm, 4px)',
  border: '1px solid var(--lf-line-2, #d1d5db)',
  background: 'var(--lf-surface, #fff)',
  color: 'var(--lf-ink, inherit)',
  textDecoration: 'none',
  fontWeight: 500,
  marginRight: 8,
};
const primary: React.CSSProperties = { ...btn, background: 'var(--lf-wood, #111)', color: '#fff', borderColor: 'transparent' };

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
    <div className="lf-import-bar" style={{ ...box, margin: '12px var(--gutter-h) 16px', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', padding: '10px 16px' }}>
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
