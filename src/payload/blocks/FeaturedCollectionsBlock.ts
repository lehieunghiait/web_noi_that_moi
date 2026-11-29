import type { Block, Field } from 'payload';
import { anchorField, sectionHeadFields } from './shared';

// Một ô bộ sưu tập: chọn từ "product-collections" hoặc nhập tay.
const collectionItemFields: Field[] = [
  {
    name: 'source',
    type: 'select',
    defaultValue: 'collection',
    required: true,
    label: { vi: 'Nguồn', en: 'Source' },
    options: [
      { label: { vi: 'Chọn bộ sưu tập', en: 'Pick a collection' }, value: 'collection' },
      { label: { vi: 'Nhập tay', en: 'Manual' }, value: 'manual' },
    ],
  },
  {
    name: 'collection',
    type: 'relationship',
    relationTo: 'product-collections',
    label: { vi: 'Bộ sưu tập', en: 'Collection' },
    admin: { condition: (_, s) => s?.source !== 'manual' },
  },
  {
    name: 'title',
    type: 'text',
    localized: true,
    label: { vi: 'Tên hiển thị', en: 'Title' },
    admin: { description: 'Bắt buộc khi nhập tay; nếu chọn bộ sưu tập thì để trống sẽ dùng tên bộ sưu tập.' },
  },
  { name: 'kicker', type: 'text', localized: true, label: { vi: 'Dòng nhỏ', en: 'Kicker' } },
  { name: 'image', type: 'upload', relationTo: 'media', label: { vi: 'Ảnh', en: 'Image' } },
  { name: 'alt', type: 'text', localized: true, label: { vi: 'Mô tả ảnh (alt)', en: 'Alt text' } },
  {
    name: 'href',
    type: 'text',
    label: { vi: 'Đường dẫn', en: 'URL' },
    admin: { description: 'Để trống khi chọn bộ sưu tập sẽ dẫn tới trang bộ sưu tập.' },
  },
  {
    type: 'row',
    fields: [
      {
        name: 'cutout',
        type: 'checkbox',
        defaultValue: false,
        label: { vi: 'Ảnh tách nền', en: 'Cut-out image' },
        admin: { width: '50%' },
      },
      {
        name: 'imagePosition',
        type: 'text',
        label: { vi: 'Vị trí ảnh (CSS object-position)', en: 'Image position' },
        admin: { width: '50%', placeholder: 'center' },
      },
    ],
  },
];

export const FeaturedCollectionsBlock: Block = {
  slug: 'featuredCollections',
  interfaceName: 'FeaturedCollectionsBlock',
  labels: { singular: { vi: 'Bộ sưu tập nổi bật', en: 'Featured collections' }, plural: { vi: 'Bộ sưu tập nổi bật', en: 'Featured collections' } },
  fields: [
    anchorField,
    ...sectionHeadFields,
    { name: 'mainLinkLabel', type: 'text', localized: true, label: { vi: 'Chữ liên kết ô chính', en: 'Main link label' }, admin: { placeholder: 'Khám phá bộ sưu tập' } },
    {
      name: 'main',
      type: 'group',
      label: { vi: 'Ô lớn', en: 'Main item' },
      fields: collectionItemFields,
    },
    {
      name: 'small',
      type: 'array',
      maxRows: 4,
      label: { vi: 'Ô nhỏ', en: 'Small items' },
      labels: { singular: { vi: 'Ô nhỏ', en: 'Small item' }, plural: { vi: 'Ô nhỏ', en: 'Small items' } },
      fields: collectionItemFields,
    },
  ],
};
