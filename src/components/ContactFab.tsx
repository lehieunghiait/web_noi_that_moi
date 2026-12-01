'use client';
import { useRef, useState } from 'react';
import { SITE, type Site } from '@/data/site';
import { useBooking } from './Booking';
import { useT } from './i18n/LocaleProvider';
import Icon from './Icon';

export default function ContactFab({ site = SITE }: { site?: Pick<Site, 'zalo' | 'phone' | 'phoneDisplay'> }) {
  const [open, setOpen] = useState(false);
  const booking = useBooking();
  const f = useT().fab;
  const fabRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={fabRef} className="fab">
      {/* Menu – dùng visibility+opacity thay vì conditional render để tránh layout jump */}
      <div className={`fab-menu${open ? ' fab-menu-open' : ''}`} aria-hidden={!open}>
        <a className="fab-item" href={site.zalo} target="_blank" rel="noopener noreferrer">
          {f.zalo}
          <span className="fab-dot zalo" aria-hidden="true">Z</span>
        </a>
        <a className="fab-item" href={`tel:${site.phone}`}>
          {site.phoneDisplay}
          <span className="fab-dot ink" aria-hidden="true"><Icon name="phone" size={18} /></span>
        </a>
        <button
          className="fab-item"
          onClick={() => { setOpen(false); booking.open(); }}
        >
          {f.book}
          <span className="fab-dot accent" aria-hidden="true"><Icon name="calendar" size={18} /></span>
        </button>
      </div>

      <button
        className="fab-main fab-main-contact"
        aria-expanded={open}
        aria-label={open ? f.close : f.open}
        onClick={() => setOpen(!open)}
      >
        {open
          ? <Icon name="close" size={22} stroke={2} />
          : <><Icon name="phone" size={20} /><span className="fab-main-label">{f.label}</span></>
        }
      </button>
    </div>
  );
}
