'use client';
import Link from '@/components/i18n/Link';
import { useT } from '@/components/i18n/LocaleProvider';

export default function NotFound() {
  const t = useT().notFound;
  return (
    <section className="wrap notfound">
      <h1 className="h2">{t.title}</h1>
      <p className="muted">{t.text}</p>
      <div className="actions"><Link href="/" className="btn btn-primary btn-square">{t.home}</Link><Link href="/#bo-suu-tap" className="btn-text">{t.collections}</Link></div>
    </section>
  );
}
