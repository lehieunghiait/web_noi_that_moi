'use client';
import { useState } from 'react';
import { PostCardItem, type PostCardView } from './PostCard';

/** Lưới bài viết + tab lọc theo chuyên mục (tab lấy từ chuyên mục thực có). */
export default function PostGrid({ posts }: { posts: PostCardView[] }) {
  const cats = [...new Set(posts.map((p) => p.cat).filter(Boolean))];
  const [tab, setTab] = useState('Tất cả');
  const list = tab === 'Tất cả' ? posts : posts.filter((p) => p.cat === tab);
  return (
    <>
      {cats.length > 1 && (
        <div className="wrap ch-tabs-wrap" role="navigation" aria-label="Lọc bài viết">
          <div className="tabs" role="tablist">
            {['Tất cả', ...cats].map((label) => (
              <button key={label} role="tab" className="tab" aria-selected={tab === label} type="button" onClick={() => setTab(label)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="wrap ch-grid-wrap">
        <div className="ch-grid">
          {list.map((a, i) => <PostCardItem key={a.href} article={a} priority={i < 3} />)}
        </div>
      </div>
    </>
  );
}
