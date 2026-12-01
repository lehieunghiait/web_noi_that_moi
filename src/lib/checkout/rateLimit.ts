// Rate limit trong bộ nhớ (cửa sổ trượt) theo khoá (IP). Trên Vercel mỗi instance có bộ nhớ riêng nên đây là
// lớp chặn nhanh; lớp thứ hai nằm trong DB (giới hạn số đơn theo SĐT – xem server.ts) nên vẫn đúng khi scale.

export type RateLimiter = {
  /** true = cho phép (và ghi nhận lượt này); false = vượt giới hạn. */
  hit: (key: string, now?: number) => { ok: boolean; retryAfter: number };
  reset: () => void;
};

export function createRateLimiter({ limit, windowMs, maxKeys = 5000 }: { limit: number; windowMs: number; maxKeys?: number }): RateLimiter {
  const hits = new Map<string, number[]>();
  return {
    hit(key, now = Date.now()) {
      const since = now - windowMs;
      const list = (hits.get(key) ?? []).filter((t) => t > since);
      if (list.length >= limit) {
        hits.set(key, list);
        return { ok: false, retryAfter: Math.max(1, Math.ceil((list[0] + windowMs - now) / 1000)) };
      }
      list.push(now);
      hits.delete(key);
      hits.set(key, list);
      // Giữ bộ nhớ có giới hạn: bỏ khoá cũ nhất (Map giữ thứ tự chèn).
      if (hits.size > maxKeys) hits.delete(hits.keys().next().value as string);
      return { ok: true, retryAfter: 0 };
    },
    reset: () => hits.clear(),
  };
}

/** IP client từ header proxy (Vercel đặt x-forwarded-for / x-real-ip). */
export function clientIp(headers: Headers): string {
  const fwd = headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim() || 'unknown';
  return headers.get('x-real-ip')?.trim() || 'unknown';
}
