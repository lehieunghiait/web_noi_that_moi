import type { Field } from 'payload';
import { slug as toSlug } from '../../data/site';

// Trường slug tự sinh từ một trường khác (mặc định "title") nếu để trống.
export const slugField = (from = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  index: true,
  unique: true,
  admin: { position: 'sidebar', description: 'Để trống sẽ tự sinh từ tiêu đề.' },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.trim()) return toSlug(value);
        const src = data?.[from];
        const text = typeof src === 'string' ? src : src && typeof src === 'object' ? (src as Record<string, string>).vi : '';
        return text ? toSlug(text) : value;
      },
    ],
  },
});

export const seoGroup: Field = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
  fields: [
    { name: 'title', type: 'text', localized: true },
    { name: 'description', type: 'textarea', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
};
