'use client';
import { useEffect } from 'react';
import Link from '@/components/i18n/Link';
import { useT } from '@/components/i18n/LocaleProvider';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useT();
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section className="wrap notfound">
      <h1 className="h2">{t.error.title}</h1>
      <p className="muted">{t.error.text}</p>
      <div className="actions" style={{ marginTop: 24 }}>
        <button className="btn btn-primary btn-square" onClick={reset}>{t.common.retry}</button>
        <Link href="/" className="btn-text">{t.notFound.home}</Link>
      </div>
    </section>
  );
}
