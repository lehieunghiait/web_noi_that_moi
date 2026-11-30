import type { CollectionAfterReadHook } from 'payload';

// URL ảnh do Payload sinh là tuyệt đối theo NEXT_PUBLIC_SERVER_URL (vd https://abc.vercel.app/api/media/file/x.webp).
// Khi admin được mở qua một tên miền khác (domain riêng, URL deploy khác của Vercel...), trình duyệt tải ảnh
// từ domain cũ → lỗi → admin hiện icon file thay cho ảnh. Hook này chỉ can thiệp khi request đến từ host
// KHÁC serverURL: đổi URL file của chính Payload (/api/<collection>/file/...) thành đường dẫn tương đối,
// để ảnh luôn tải từ đúng domain đang mở. Cùng host → giữ nguyên dữ liệu như cũ.
const FILE_URL = /^https?:\/\/[^/]+(\/api\/[^/]+\/file\/.+)$/;

function hostOf(url?: string | null) {
  try {
    return url ? new URL(url).host : '';
  } catch {
    return '';
  }
}

const toRelative = (v: unknown) => {
  if (typeof v !== 'string') return v;
  const m = v.match(FILE_URL);
  return m ? m[1] : v;
};

export const relativeFileUrlsForOtherHosts: CollectionAfterReadHook = ({ doc, req }) => {
  const reqHost = req?.headers?.get?.('x-forwarded-host') || req?.headers?.get?.('host') || '';
  const serverHost = hostOf(req?.payload?.config?.serverURL);
  if (!doc || !reqHost || !serverHost || reqHost === serverHost) return doc;

  doc.url = toRelative(doc.url);
  doc.thumbnailURL = toRelative(doc.thumbnailURL);
  if (doc.sizes && typeof doc.sizes === 'object') {
    for (const size of Object.values(doc.sizes as Record<string, { url?: unknown } | null>)) {
      if (size && typeof size === 'object') size.url = toRelative(size.url);
    }
  }
  return doc;
};
