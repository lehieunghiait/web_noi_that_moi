// Server component: trang tĩnh từ collection "pages" (chính sách, giới thiệu...), dựng theo khối.
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from 'next';
import Link from 'next/link';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import { getPageDoc, getPolicyDoc } from '@/lib/catalog';
import { getLatestPosts, getSiteData, mapHomepage, mediaUrl } from '@/lib/cms';
import RichText from './RichText';
import SectionRenderer from './SectionRenderer';

const HOME_BLOCKS = new Set(['hero', 'featuredCollections', 'styles', 'spaces', 'featuredProducts', 'journal', 'brandStory']);

type PageRef = { slugsKey: string } | { policy: string };
const loadDoc = (ref: PageRef, draft: boolean) => ('policy' in ref ? getPolicyDoc(ref.policy, draft) : getPageDoc(ref.slugsKey, draft));

export async function cmsPageMetadata(ref: PageRef, canonical: string): Promise<Metadata> {
  const { isEnabled: draft } = await draftMode();
  const doc = await loadDoc(ref, draft);
  if (!doc) return { title: 'Không tìm thấy trang' };
  const title = doc.seo?.title || doc.title;
  const description = doc.seo?.description || undefined;
  const image = mediaUrl(doc.seo?.image, 'large');
  return {
    title,
    ...(description ? { description } : {}),
    alternates: { canonical },
    openGraph: { title, ...(description ? { description } : {}), ...(image ? { images: [image] } : {}) },
  };
}

export default async function CmsPage({ page, crumb }: { page: PageRef; crumb?: { label: string; href: string } }) {
  const { isEnabled: draft } = await draftMode();
  const doc = await loadDoc(page, draft);
  if (!doc) notFound();
  const { site } = await getSiteData();
  const blocks: any[] = Array.isArray(doc.layout) ? doc.layout : [];
  const needsPosts = blocks.some((b) => b?.blockType === 'journal');
  const latestPosts = needsPosts ? await getLatestPosts(3, draft) : [];
  const isPolicy = doc.pageType === 'policy';
  const updated = typeof doc.updatedAt === 'string' ? new Date(doc.updatedAt) : null;

  return (
    <>
      <header className="wrap page-head">
        <nav className="crumbs small" aria-label="Breadcrumb">
          <Link href="/">Trang chủ</Link>
          {crumb && <> / <span className="muted">{crumb.label}</span></>}
        </nav>
        {isPolicy && <p className="kicker accent">Chính sách</p>}
        <h1 className="h2">{doc.title}</h1>
        {isPolicy && updated && !Number.isNaN(updated.getTime()) && (
          <p className="muted small">Cập nhật {updated.toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' })}</p>
        )}
      </header>
      <div className="page-blocks">
        {blocks.map((b, i) => {
          if (b?.blockType === 'richText') {
            return (
              <div key={b.id ?? i} className={`wrap page-rt${b.width === 'wide' ? ' wide' : ''}`}>
                <RichText data={b.content} />
              </div>
            );
          }
          if (HOME_BLOCKS.has(b?.blockType)) {
            const [section] = mapHomepage({ layout: [b] }, { site, latestPosts });
            return section ? <SectionRenderer key={b.id ?? i} section={section} /> : null;
          }
          return null;
        })}
        {!blocks.length && <div className="wrap page-rt"><p className="muted">Nội dung đang được cập nhật.</p></div>}
      </div>
    </>
  );
}
