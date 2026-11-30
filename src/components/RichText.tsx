/* eslint-disable @typescript-eslint/no-explicit-any */
import { RichText as LexicalRichText, LinkJSXConverter, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react';

// Liên kết nội bộ trong trình soạn thảo (chọn tài liệu) → đường dẫn trên site.
const internalDocToHref = ({ linkNode }: { linkNode: any }): string => {
  const doc = linkNode?.fields?.doc;
  const rel = doc?.relationTo as string | undefined;
  const value = doc?.value;
  const slug = value && typeof value === 'object' ? value.slug : undefined;
  if (!slug) return '#';
  switch (rel) {
    case 'products': return `/san-pham/${slug}`;
    case 'posts': return `/cam-hung/${slug}`;
    case 'categories': return `/${slug}`;
    case 'pages': return `/${slug}`;
    default: return `/${slug}`;
  }
};

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
});

/** Hiển thị nội dung richText (Lexical) từ Payload với kiểu chữ của site (.prose). */
export default function RichText({ data, className = '' }: { data: any; className?: string }) {
  if (!data || typeof data !== 'object' || !data.root) return null;
  return <LexicalRichText data={data} converters={converters} className={`prose ${className}`.trim()} />;
}
