import { Fragment, type ReactNode } from 'react';

/** "Nội thất gỗ mang *hồn Đông Dương*" → Nội thất gỗ mang <i>hồn Đông Dương</i>. Dùng được cả server lẫn client. */
export function withEm(text: string): ReactNode {
  if (!text.includes('*')) return text;
  return text.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, i) =>
    part.length > 2 && part.startsWith('*') && part.endsWith('*')
      ? <i key={i}>{part.slice(1, -1)}</i>
      : <Fragment key={i}>{part}</Fragment>,
  );
}
