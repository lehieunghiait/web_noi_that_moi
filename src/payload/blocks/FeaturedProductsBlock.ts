import type { Block } from 'payload';
import { linkGroup, sectionHeadFields } from './shared';

// Sản phẩm nổi bật theo tab (Nổi bật / Mới về / Có sẵn tại showroom).
export const FeaturedProductsBlock: Block = {
  slug: 'featuredProducts',
  interfaceName: 'FeaturedProductsBlock',
  labels: { singular: { vi: 'Sản phẩm nổi bật (tab)', en: 'Featured products' }, plural: { vi: 'Sản phẩm nổi bật', en: 'Featured products' } },
  fields: [
    ...sectionHeadFields,
    linkGroup('viewAll', { vi: 'Liên kết "Xem tất cả"', en: '"View all" link' }),
    {
      name: 'tabs',
      type: 'array',
      minRows: 1,
      label: { vi: 'Tab', en: 'Tabs' },
      labels: { singular: { vi: 'Tab', en: 'Tab' }, plural: { vi: 'Tab', en: 'Tabs' } },
      fields: [
        { name: 'label', type: 'text', localized: true, required: true, label: { vi: 'Tên tab', en: 'Label' } },
        {
          name: 'products',
          type: 'relationship',
          relationTo: 'products',
          hasMany: true,
          label: { vi: 'Sản phẩm (theo thứ tự)', en: 'Products (in order)' },
        },
      ],
    },
  ],
};
