import type { Block } from 'payload';
import { ctaButtons } from './shared';

// Kêu gọi hành động: đặt lịch xem showroom, gọi điện, Zalo...
export const CtaBlock: Block = {
  slug: 'cta',
  interfaceName: 'CtaBlock',
  labels: { singular: { vi: 'Kêu gọi hành động', en: 'Call to action' }, plural: { vi: 'Kêu gọi hành động', en: 'Calls to action' } },
  fields: [
    { name: 'heading', type: 'text', localized: true, required: true, label: { vi: 'Tiêu đề', en: 'Heading' } },
    { name: 'text', type: 'textarea', localized: true, label: { vi: 'Nội dung', en: 'Text' } },
    { name: 'backgroundImage', type: 'upload', relationTo: 'media', label: { vi: 'Ảnh nền', en: 'Background image' } },
    {
      name: 'theme',
      type: 'select',
      defaultValue: 'light',
      label: { vi: 'Tông màu', en: 'Theme' },
      options: [
        { label: { vi: 'Sáng', en: 'Light' }, value: 'light' },
        { label: { vi: 'Tối', en: 'Dark' }, value: 'dark' },
      ],
    },
    ctaButtons('buttons', 3),
  ],
};
