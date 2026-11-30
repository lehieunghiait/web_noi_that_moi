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

// Icon ở đầu breadcrumb (admin.components.graphics.Icon): ngôi nhà nét mảnh màu nâu gỗ.
export function BrandIcon() {
  return (
    <span className="lf-brand-icon" role="img" aria-label="Trang tổng quan">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10.2 12 3l9 7.2" />
        <path d="M5.5 8.6V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V8.6" />
        <path d="M10 21v-5.5a2 2 0 0 1 4 0V21" />
      </svg>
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
