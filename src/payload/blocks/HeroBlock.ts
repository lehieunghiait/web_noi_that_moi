import type { Block } from 'payload';
import { ctaButtons } from './shared';

// Hero trang chủ: ảnh nền (slideshow), tiêu đề, mô tả, nút bấm và tối đa 3 sản phẩm nổi bật.
export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: { vi: 'Hero (ảnh lớn đầu trang)', en: 'Hero' }, plural: { vi: 'Hero', en: 'Heroes' } },
  fields: [
    { name: 'kicker', type: 'text', localized: true, label: { vi: 'Dòng nhỏ phía trên', en: 'Kicker' } },
    {
      name: 'heading',
      type: 'text',
      localized: true,
      required: true,
      label: { vi: 'Tiêu đề', en: 'Heading' },
      admin: { description: 'Bọc chữ nghiêng bằng *...*, VD: Nội thất gỗ mang *hồn Đông Dương*' },
    },
    { name: 'subheading', type: 'textarea', localized: true, label: { vi: 'Mô tả', en: 'Subheading' } },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      label: { vi: 'Ảnh nền', en: 'Background image' },
    },
    {
      name: 'slides',
      type: 'array',
      maxRows: 6,
      label: { vi: 'Ảnh nền trình chiếu (thêm)', en: 'Additional slideshow images' },
      labels: { singular: { vi: 'Ảnh', en: 'Slide' }, plural: { vi: 'Ảnh', en: 'Slides' } },
      admin: { description: 'Tuỳ chọn. Nếu có, hero tự chuyển ảnh sau ảnh nền chính.' },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true, label: { vi: 'Ảnh', en: 'Image' } },
        { name: 'alt', type: 'text', localized: true, label: { vi: 'Mô tả ảnh (alt)', en: 'Alt text' } },
      ],
    },
    ctaButtons('buttons', 3),
    {
      name: 'picksHeading',
      type: 'text',
      localized: true,
      label: { vi: 'Tiêu đề nhóm sản phẩm', en: 'Picks heading' },
      admin: { placeholder: 'Sản phẩm nổi bật' },
    },
    {
      name: 'picks',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      maxRows: 3,
      label: { vi: 'Sản phẩm nổi bật (tối đa 3)', en: 'Featured picks (max 3)' },
    },
  ],
};
