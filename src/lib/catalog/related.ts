// Gợi ý "Sản phẩm liên quan" khi admin chưa chọn: thuần TypeScript (test được), dữ liệu lấy ở related.server.ts.

export type RelatedCandidate = {
  id: string;
  categoryIds: string[];
  collectionIds: string[];
  materials: string[];
  priceMin: number | null;
  inStock: boolean;
  popularity: number;
};

export const RELATED_LIMIT = 4;

/** Điểm giống nhau: cùng bộ sưu tập > cùng danh mục > cùng chất liệu > giá gần. 0 = không liên quan. */
export function relatedScore(base: RelatedCandidate, c: RelatedCandidate): number {
  const shared = (a: string[], b: string[]) => a.filter((x) => b.includes(x)).length;
  const collections = shared(base.collectionIds, c.collectionIds);
  const categories = shared(base.categoryIds, c.categoryIds);
  const materials = shared(base.materials, c.materials);
  if (!collections && !categories && !materials) return 0;
  let score = collections * 4 + categories * 3 + materials * 2;
  if (base.priceMin && c.priceMin) {
    const ratio = Math.abs(c.priceMin - base.priceMin) / base.priceMin;
    if (ratio <= 0.3) score += 2;
    else if (ratio <= 0.6) score += 1;
  }
  return score;
}

/** Chọn tối đa `limit` sản phẩm: bỏ chính nó + hết hàng, xếp theo điểm, rồi phổ biến, rồi giá gần nhất. */
export function pickRelated(base: RelatedCandidate, candidates: RelatedCandidate[], limit = RELATED_LIMIT): string[] {
  const priceGap = (c: RelatedCandidate) => (base.priceMin && c.priceMin ? Math.abs(c.priceMin - base.priceMin) : Number.MAX_SAFE_INTEGER);
  return candidates
    .filter((c) => c.id !== base.id && c.inStock)
    .map((c) => ({ c, score: relatedScore(base, c) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.c.popularity - a.c.popularity || priceGap(a.c) - priceGap(b.c))
    .slice(0, limit)
    .map((x) => x.c.id);
}
