import type { Metadata } from 'next';
import Link from 'next/link';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import BookingButton from '@/components/BookingButton';
import CmsImage from '@/components/CmsImage';
import { PostCardItem, formatDate } from '@/components/PostCard';
import ProductCell from '@/components/ProductCard';
import RichText from '@/components/RichText';
import { getPostPage } from '@/lib/catalog';
import { getSiteData } from '@/lib/cms';

// ISR 60 giây; draft mode (xem trước) render động.
export const revalidate = 60;
// Mảng rỗng = không build sẵn lúc deploy, nhưng mỗi đường dẫn được render lần đầu rồi CACHE (ISR)
// thay vì render lại + truy vấn DB ở MỌI lượt xem (thiếu hàm này Next coi route là dynamic).
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { isEnabled: draft } = await draftMode();
  const data = await getPostPage(slug, draft);
  if (!data) return { title: 'Không tìm thấy bài viết' };
  const title = data.seo.title || data.post.title;
  const description = data.seo.description || data.post.desc || undefined;
  return {
    title,
    description,
    alternates: { canonical: `/cam-hung/${slug}` },
    openGraph: {
      type: 'article',
      title,
      ...(description ? { description } : {}),
      ...(data.seo.image ? { images: [data.seo.image] } : {}),
      ...(data.post.date ? { publishedTime: data.post.date } : {}),
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const { isEnabled: draft } = await draftMode();
  const [data, { site }] = await Promise.all([getPostPage(slug, draft), getSiteData()]);
  if (!data) notFound();
  const { post, content, related, more } = data;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    ...(post.desc ? { description: post.desc } : {}),
    ...(post.img ? { image: /^https?:/.test(post.img) ? post.img : `${site.url}${post.img}` } : {}),
    ...(post.date ? { datePublished: post.date } : {}),
    mainEntityOfPage: `${site.url}/cam-hung/${slug}`,
    publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `${site.url}/images/logo.png` } },
    ...(data.author ? { author: { '@type': 'Person', name: data.author } } : { author: { '@type': 'Organization', name: site.name } }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="post">
        <header className="wrap post-head">
          <nav className="crumbs small" aria-label="Breadcrumb">
            <Link href="/">Trang chủ</Link> / <Link href="/cam-hung">Cảm hứng</Link>
          </nav>
          <p className="kicker accent">
            {post.cat}
            {post.date && <span className="ch-date"> · {formatDate(post.date)}</span>}
          </p>
          <h1 className="h2 post-title">{post.title}</h1>
          {post.desc && <p className="lead post-lead">{post.desc}</p>}
        </header>

        {post.img && (
          <div className="wrap">
            <div className={`post-cover${post.cutout ? ' cutout' : ''}`}>
              <CmsImage src={post.img} alt={post.alt} sizes="(max-width: 1280px) 100vw, 1216px" priority />
            </div>
          </div>
        )}

        <div className="wrap">
          <div className="post-body">
            {content ? <RichText data={content} /> : <p className="muted">Nội dung đang được cập nhật.</p>}
            <div className="post-cta">
              <p className="small muted">Muốn xem tận mắt màu gỗ và kích thước?</p>
              <BookingButton className="btn btn-primary btn-square">Đặt lịch xem showroom</BookingButton>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="wrap section">
          <div className="section-head split">
            <h2 className="h2">Sản phẩm trong bài</h2>
            <Link href="/san-pham" className="link-more">Tất cả sản phẩm</Link>
          </div>
          <div className="pgrid">
            {related.map((p) => <ProductCell key={p.id} p={p} />)}
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="wrap section post-more">
          <div className="section-head split">
            <h2 className="h2">Bài viết khác</h2>
            <Link href="/cam-hung" className="link-more">Tất cả bài viết</Link>
          </div>
          <div className="ch-grid">
            {more.map((a) => <PostCardItem key={a.href} article={a} />)}
          </div>
        </section>
      )}
    </>
  );
}
