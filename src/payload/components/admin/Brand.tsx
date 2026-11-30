import React from 'react';

// Logo trên trang đăng nhập (admin.components.graphics.Logo).
export function BrandLogo() {
  return (
    <div className="lf-brand-logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo.png" alt="Linh's Furniture" width={240} height={41} />
      <span className="lf-brand-logo__caption">Trang quản trị nội dung</span>
    </div>
  );
}

// Icon nhỏ ở breadcrumb (admin.components.graphics.Icon): chữ L trong ô bo góc nâu gỗ.
export function BrandIcon() {
  return (
    <span className="lf-brand-icon" aria-label="Linh's Furniture">
      L
    </span>
  );
}

// Khối thương hiệu đầu sidebar (admin.components.beforeNav).
export function NavBrand() {
  return (
    <a className="lf-nav-brand" href="/admin" aria-label="Về trang tổng quan">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo.png" alt="Linh's Furniture" width={168} height={28} />
      <span className="lf-nav-brand__tag">Admin</span>
    </a>
  );
}

export default BrandLogo;
