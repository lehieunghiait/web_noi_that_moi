import Link from 'next/link';
import CmsImage from './CmsImage';

export type PostCardView = { cat: string; title: string; desc: string; img: string; alt: string; href: string; cutout: boolean; date?: string };

export const formatDate = (iso?: string) => {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Asia/Ho_Chi_Minh' });
};

function CameraIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

/** Thẻ bài viết (trang Cảm hứng, "Bài viết khác"). */
export function PostCardItem({ article, priority }: { article: PostCardView; priority?: boolean }) {
  return (
    <article className="ch-card card">
      <Link href={article.href} className={`ch-img-wrap${article.cutout ? ' cutout' : ''}`} tabIndex={-1} aria-hidden="true">
        {article.img ? (
          <CmsImage src={article.img} alt={article.alt || article.title} sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 400px" priority={priority} />
        ) : (
          <span className="ch-img-placeholder">
            <CameraIcon />
            <span className="ch-img-label">Ảnh minh hoạ</span>
          </span>
        )}
      </Link>
      <div className="ch-card-body">
        <p className="kicker kicker--small accent" style={{ marginBottom: 8 }}>
          {article.cat}
          {article.date && <span className="ch-date"> · {formatDate(article.date)}</span>}
        </p>
        <h2 className="ch-card-title card-title">
          <Link href={article.href} className="ch-card-title-link">{article.title}</Link>
        </h2>
        {article.desc && <p className="ch-card-desc muted">{article.desc}</p>}
        <Link href={article.href} className="link-more ch-read-more">Đọc tiếp</Link>
      </div>
    </article>
  );
}

