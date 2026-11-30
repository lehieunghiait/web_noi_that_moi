import type { Block } from 'payload';
import { sectionHeadFields } from './shared';

// "Bạn thuộc về phong cách nào?" – danh sách phong cách nội thất.
export const StylesBlock: Block = {
  slug: 'styles',
  interfaceName: 'StylesBlock',
  labels: { singular: { vi: 'Phong cách nội thất', en: 'Styles' }, plural: { vi: 'Phong cách nội thất', en: 'Styles' } },
  fields: [
    ...sectionHeadFields,
    {
      name: 'items',
      type: 'array',
      label: { vi: 'Phong cách', en: 'Styles' },
      labels: { singular: { vi: 'Phong cách', en: 'Style' }, plural: { vi: 'Phong cách', en: 'Styles' } },
      fields: [
        { name: 'name', type: 'text', localized: true, required: true, label: { vi: 'Tên', en: 'Name' } },
        { name: 'desc', type: 'text', localized: true, label: { vi: 'Mô tả ngắn', en: 'Description' } },
        { name: 'image', type: 'upload', relationTo: 'media', label: { vi: 'Ảnh', en: 'Image' } },
        { name: 'alt', type: 'text', localized: true, label: { vi: 'Mô tả ảnh (alt)', en: 'Alt text' } },
        {
          name: 'href',
          type: 'text',
          label: { vi: 'Đường dẫn', en: 'URL' },
          admin: { description: 'Để trống sẽ dùng /phong-cach/<tên-không-dấu>.' },
        },
      ],
    },
  ],
};
