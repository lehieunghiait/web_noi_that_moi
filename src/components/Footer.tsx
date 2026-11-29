import Image from 'next/image';
import Link from 'next/link';
import { FOOTER, HOURS_TEXT, SITE, type FooterData, type Site } from '@/data/site';
import Icon from './Icon';

const SOCIAL_ICON: Record<string, string> = { facebook: 'fb', instagram: 'ig' };
const SOCIAL_TEXT: Record<string, string> = { zalo: 'Z', tiktok: 'TT', youtube: 'YT', pinterest: 'P' };

type Props = { site?: Site; hoursText?: string; footer?: FooterData };

export default function Footer({ site = SITE, hoursText = HOURS_TEXT, footer = FOOTER }: Props) {
  const year = new Date().getFullYear();
  const legal = footer.copyright
    ? footer.copyright.replace(/\{year\}/g, String(year))
    : `${site.company} · MST ${site.taxId} · © 2016 – ${year} ${site.name}`;
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Image src="/images/logo.png" alt="Linh's Furniture" width={177} height={30} />
          <p className="footer-about">{footer.about}</p>
          <div className="social">
            {footer.social.map((l) => (
              <a key={`${l.platform}-${l.url}`} href={l.url} aria-label={l.label} className="icon-btn bordered">
                {SOCIAL_ICON[l.platform] ? <Icon name={SOCIAL_ICON[l.platform]} size={18} /> : <span aria-hidden="true">{SOCIAL_TEXT[l.platform] ?? l.platform.slice(0, 2).toUpperCase()}</span>}
              </a>
            ))}
          </div>
        </div>
        {footer.columns.map((c) => (
          <nav key={c.title} aria-label={c.ariaLabel ?? c.title}><p className="footer-h">{c.title}</p>{c.links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}</nav>
        ))}
        <div>
          <p className="footer-h">Showroom</p>
          <address>{site.address}<br />{hoursText}<br /><a href={`tel:${site.phone}`}><b>{site.phoneDisplay}</b></a> (gọi, Zalo)<br /><a href={`mailto:${site.email}`}>{site.email}</a></address>
          <a href={site.maps} target="_blank" rel="noopener" className="link-more">Chỉ đường</a>
        </div>
      </div>
      <div className="footer-legal">
        <div className="wrap footer-legal-in">
          <span>{legal}</span>
          <span className="placeholder-box">Logo Đã thông báo Bộ Công Thương</span>
        </div>
      </div>
    </footer>
  );
}
