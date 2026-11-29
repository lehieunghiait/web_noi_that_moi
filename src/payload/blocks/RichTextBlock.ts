import type { Block } from 'payload';

// Khối văn bản tự do (dùng cho trang chính sách, giới thiệu...).
export const RichTextBlock: Block = {
  slug: 'richText',
  interfaceName: 'RichTextBlock',
  labels: { singular: { vi: 'Văn bản', en: 'Rich text' }, plural: { vi: 'Văn bản', en: 'Rich text' } },
  fields: [
    { name: 'content', type: 'richText', localized: true, required: true, label: { vi: 'Nội dung', en: 'Content' } },
    {
      name: 'width',
      type: 'select',
      defaultValue: 'narrow',
      label: { vi: 'Độ rộng', en: 'Width' },
      options: [
        { label: { vi: 'Hẹp (dễ đọc)', en: 'Narrow' }, value: 'narrow' },
        { label: { vi: 'Rộng', en: 'Wide' }, value: 'wide' },
      ],
    },
  ],
};
