'use client';
import { useNav, usePreferences } from '@payloadcms/ui';
import { usePathname } from 'next/navigation';
import React, { useEffect, useRef } from 'react';
import { Icon } from './icons';

// Mục "Tổng quan" đầu menu (admin.components.beforeNavLinks) – cùng kiểu với link collection.
// Kèm: giữ sidebar mở cố định trên màn laptop (1025–1440px). Payload mặc định đóng sidebar ở
// khổ này; ta mở lại một lần sau khi tải trang, trừ khi người dùng đã tự đóng (lưu trong preferences).
export function NavDashboardLink() {
  const pathname = usePathname();
  const active = pathname === '/admin' || pathname === '/admin/';
  const { hydrated, navOpen, setNavOpen } = useNav();
  const { getPreference } = usePreferences();
  const userToggled = useRef(false);

  // Ghi nhận khi người dùng tự bấm nút đóng/mở menu → không tự mở lại nữa.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('.nav-toggler')) userToggled.current = true;
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    if (!hydrated || navOpen || userToggled.current || window.innerWidth <= 1024) return;
    let cancelled = false;
    void getPreference<{ open?: boolean }>('nav').then((pref) => {
      if (!cancelled && pref?.open !== false && !userToggled.current && window.innerWidth > 1024) setNavOpen(true);
    });
    return () => {
      cancelled = true;
    };
  }, [hydrated, navOpen, getPreference, setNavOpen]);

  return (
    <div className="lf-nav-home">
      <a className={`nav__link lf-nav-home__link${active ? ' lf-active' : ''}`} href="/admin" aria-current={active ? 'page' : undefined}>
        <Icon name="dashboard" size={18} />
        <span className="nav__link-label">Tổng quan</span>
      </a>
    </div>
  );
}

export default NavDashboardLink;
