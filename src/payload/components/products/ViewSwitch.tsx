'use client';
import React from 'react';

export type ViewMode = 'grid' | 'list' | 'table';

export function ViewSwitch({ mode, onChange }: { mode: ViewMode; onChange: (m: ViewMode) => void }) {
  const items: { m: ViewMode; label: string; icon: React.ReactNode }[] = [
    {
      m: 'grid',
      label: 'Lưới',
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
        </svg>
      ),
    },
    {
      m: 'list',
      label: 'Danh sách',
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <rect x="3.5" y="4" width="5" height="5" rx="1.2" />
          <rect x="3.5" y="15" width="5" height="5" rx="1.2" />
          <path d="M12 6.5h8.5M12 17.5h8.5" />
        </svg>
      ),
    },
    {
      m: 'table',
      label: 'Bảng',
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="3.5" y="4" width="17" height="16" rx="2" />
          <path d="M3.5 9.5h17M3.5 14.8h17M9.5 9.5V20" />
        </svg>
      ),
    },
  ];
  return (
    <div className="lf-seg" role="group" aria-label="Chế độ xem">
      {items.map((it) => (
        <button
          key={it.m}
          type="button"
          className={`lf-seg__btn${mode === it.m ? ' is-active' : ''}`}
          aria-pressed={mode === it.m}
          title={it.label}
          onClick={() => onChange(it.m)}
        >
          {it.icon}
          <span>{it.label}</span>
        </button>
      ))}
    </div>
  );
}

