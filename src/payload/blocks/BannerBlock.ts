import type { Block } from 'payload';
import { linkFields } from './shared';

// Banner khuyến mãi / thông báo, có thể đặt thời gian hiển thị.
export const BannerBlock: Block = {
  slug: 'banner',
  interfaceName: 'BannerBlock',
  labels: { singular: { vi: 'Banner', en: 'Banner' }, plural: { vi: 'Banner', en: 'Banners' } },
  fields: [
    { name: 'image', type: 'upload', relationTo: 'media', label: { vi: 'Ảnh', en: 'Image' } },
    { name: 'title', type: 'text', localized: true, required: true, label: { vi: 'Tiêu đề', en: 'Title' } },
    { name: 'text', type: 'textarea', localized: true, label: { vi: 'Nội dung', en: 'Text' } },
    {
      name: 'link',
      type: 'group',
      label: { vi: 'Liên kết', en: 'Link' },
      fields: linkFields(),
    },
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'wide',
      label: { vi: 'Kiểu hiển thị', en: 'Variant' },
      options: [
        { label: { vi: 'Ảnh rộng', en: 'Wide image' }, value: 'wide' },
        { label: { vi: 'Ảnh bên trái', en: 'Image left' }, value: 'imageLeft' },
        { label: { vi: 'Ảnh bên phải', en: 'Image right' }, value: 'imageRight' },
        { label: { vi: 'Dải chữ', en: 'Text strip' }, value: 'strip' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'activeFrom',
          type: 'date',
          label: { vi: 'Hiển thị từ', en: 'Active from' },
          admin: { width: '50%', date: { pickerAppearance: 'dayAndTime' } },
        },
        {
          name: 'activeUntil',
          type: 'date',
          label: { vi: 'Hiển thị đến', en: 'Active until' },
          admin: { width: '50%', date: { pickerAppearance: 'dayAndTime' } },
        },
      ],
    },
  ],
};
