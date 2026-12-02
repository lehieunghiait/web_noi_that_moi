// Danh sách id sản phẩm lưu ở trình duyệt (yêu thích, đã xem gần đây). Thuần – test được.

export type IdList = string[];

const isId = (x: unknown): x is string => typeof x === 'string' && /^\d{1,12}$/.test(x);

/** Đọc JSON từ localStorage an toàn: dữ liệu hỏng / sai kiểu → danh sách rỗng. */
export function parseIdList(raw: string | null, max: number): IdList {
  if (!raw) return [];
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? [...new Set(v.map((x) => (typeof x === 'number' ? String(x) : x)).filter(isId))].slice(0, max) : [];
  } catch {
    return [];
  }
}

/** Bật/tắt yêu thích: chưa có → thêm lên đầu; đã có → bỏ. */
export function toggleId(list: IdList, id: string, max: number): IdList {
  return list.includes(id) ? list.filter((x) => x !== id) : [id, ...list].slice(0, max);
}

/** Đã xem: đưa lên đầu, không trùng, giữ tối đa `max`. */
export function pushRecent(list: IdList, id: string, max: number): IdList {
  if (list[0] === id) return list;
  return [id, ...list.filter((x) => x !== id)].slice(0, max);
}

/** Bỏ id không còn tồn tại (sản phẩm đã xoá / ngừng bán). Trả lại chính `list` nếu không đổi. */
export function pruneIds(list: IdList, alive: Iterable<string>): IdList {
  const ok = new Set(alive);
  const next = list.filter((x) => ok.has(x));
  return next.length === list.length ? list : next;
}
