import type { GlobalConfig } from 'payload';
import { anyone, isAdmin } from '../access';
import { homeBlocks } from '../blocks';
import { previewUrl } from '../blocks/shared';
import { seoGroup } from '../fields/slug';
import { auditGlobalAfterChange } from '../hooks/auditLog';

// Trang chủ dựng theo khối.
export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: { vi: 'Trang chủ', en: 'Homepage' },
  admin: {
    group: { vi: 'Nội dung', en: 'Content' },
    preview: (_doc, { locale }) => previewUrl('/', locale),
    livePreview: { url: ({ locale }) => previewUrl('/', locale?.code) },
  },
  access: { read: anyone, update: isAdmin },
  versions: { drafts: true, max: 30 },
  hooks: { afterChange: [auditGlobalAfterChange] },
  fields: [
    { name: 'layout', type: 'blocks', blocks: homeBlocks, label: { vi: 'Các khối trang chủ', en: 'Layout' } },
    seoGroup,
  ],
};
