import type { Block } from 'payload';
import { linkGroup, sectionHeadFields } from './shared';

// "Khám phá không gian" – carousel theo phòng (chọn danh mục hoặc nhập tay).
export const SpacesBlock: Block = {
  slug: 'spaces',
  interfaceName: 'SpacesBlock',
  labels: { singular: { vi: 'Không gian', en: 'Spaces' }, plural: { vi: 'Không gian', en: 'Spaces' } },
  fields: [
    ...sectionHeadFields,
    linkGroup('viewAll', { vi: 'Liên kết "Tất cả sản phẩm"', en: '"View all" link' }),
    {
      name: 'items',
      type: 'array',
      label: { vi: 'Không gian', en: 'Spaces' },
      labels: { singular: { vi: 'Không gian', en: 'Space' }, plural: { vi: 'Không gian', en: 'Spaces' } },
      fields: [
        {
          name: 'category',
          type: 'relationship',
          relationTo: 'categories',
          label: { vi: 'Danh mục', en: 'Category' },
          admin: { description: 'Tuỳ chọn. Nếu chọn, tên/đường dẫn/ảnh để trống sẽ lấy từ danh mục.' },
        },
        { name: 'name', type: 'text', localized: true, label: { vi: 'Tên', en: 'Name' } },
        { name: 'href', type: 'text', label: { vi: 'Đường dẫn', en: 'URL' } },
        { name: 'image', type: 'upload', relationTo: 'media', label: { vi: 'Ảnh', en: 'Image' } },
        { name: 'alt', type: 'text', localized: true, label: { vi: 'Mô tả ảnh (alt)', en: 'Alt text' } },
        { name: 'cutout', type: 'checkbox', defaultValue: false, label: { vi: 'Ảnh tách nền', en: 'Cut-out image' } },
      ],
    },
  ],
};
