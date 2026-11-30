import type { Block } from 'payload';
import { linkGroup, sectionHeadFields } from './shared';

// "Cảm hứng – Không gian sống": bài viết đầu tiên là bài lớn, các bài sau ở cột bên.
export const JournalBlock: Block = {
  slug: 'journal',
  interfaceName: 'JournalBlock',
  labels: { singular: { vi: 'Bài viết cảm hứng', en: 'Journal' }, plural: { vi: 'Bài viết cảm hứng', en: 'Journal' } },
  fields: [
    ...sectionHeadFields,
    linkGroup('viewAll', { vi: 'Liên kết "Tất cả bài viết"', en: '"All posts" link' }),
    {
      name: 'posts',
      type: 'relationship',
      relationTo: 'posts',
      hasMany: true,
      maxRows: 5,
      label: { vi: 'Bài viết', en: 'Posts' },
      admin: { description: 'Bài đầu tiên hiển thị lớn. Để trống sẽ lấy các bài mới nhất.' },
    },
  ],
};
