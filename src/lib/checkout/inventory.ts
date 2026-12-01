// Chỉ dùng ở server. Khoá dòng sản phẩm + trừ tồn kho bằng SQL nguyên tử, chạy TRONG transaction của Payload.
//
// Vì sao không dùng payload.update(): collection products có bản nháp/phiên bản (autosave). Cập nhật cả tài liệu
// sẽ tạo phiên bản mới và có thể đè bản nháp admin đang sửa. Ở đây chỉ đụng tới đúng cột `stock`:
//   - bảng chính (bản đã xuất bản) → giá trị dùng để bán;
//   - phiên bản "latest" (bản admin đang mở trong form) → trừ tương ứng để admin thấy số mới.
import { sql } from '@payloadcms/db-postgres';
import type { Payload, PayloadRequest } from 'payload';

type Executor = { execute: (query: ReturnType<typeof sql>) => Promise<{ rows: Record<string, unknown>[] }> };
type DrizzleAdapterLike = { drizzle: Executor; sessions?: Record<string | number, { db: Executor }> };

export class InsufficientStockError extends Error {
  constructor(public productId: number, public variantRowId?: string) {
    super(`Không đủ tồn kho cho sản phẩm ${productId}${variantRowId ? ` (biến thể ${variantRowId})` : ''}`);
    this.name = 'InsufficientStockError';
  }
}

/** Kết nối DB của transaction hiện tại (req.transactionID) – bắt buộc phải có transaction. */
async function txDb(payload: Payload, req: PayloadRequest): Promise<Executor> {
  const adapter = payload.db as unknown as DrizzleAdapterLike;
  const id = req.transactionID ? await req.transactionID : undefined;
  const session = id !== undefined ? adapter.sessions?.[id] : undefined;
  if (!session) throw new Error('inventory: cần chạy trong transaction (initTransaction)');
  return session.db;
}

/**
 * Khoá các dòng sản phẩm (SELECT … FOR UPDATE, theo thứ tự id để tránh deadlock) cho tới khi transaction kết thúc.
 * Hai đơn cùng lúc mua cùng sản phẩm sẽ xếp hàng: đơn sau đọc tồn kho SAU khi đơn trước commit.
 */
export async function lockProducts(payload: Payload, req: PayloadRequest, ids: number[]) {
  if (!ids.length) return;
  const db = await txDb(payload, req);
  const sorted = [...new Set(ids)].sort((a, b) => a - b);
  await db.execute(sql`SELECT id FROM "products" WHERE id IN (${sql.join(sorted.map((id) => sql`${id}`), sql`, `)}) ORDER BY id FOR UPDATE`);
}

export type StockDeduction = { productId: number; variantRowId?: string; qty: number };

/** Trừ tồn kho (chỉ với sản phẩm/biến thể có theo dõi số lượng). Không đủ hàng → ném InsufficientStockError. */
export async function deductStock(payload: Payload, req: PayloadRequest, items: StockDeduction[]) {
  const db = await txDb(payload, req);
  for (const { productId, variantRowId, qty } of items) {
    if (variantRowId) {
      const res = await db.execute(sql`
        UPDATE "products_variants" SET "stock" = "stock" - ${qty}
        WHERE "_parent_id" = ${productId} AND "id" = ${variantRowId} AND "stock" IS NOT NULL AND "stock" >= ${qty}
        RETURNING "stock"`);
      if (!res.rows.length) throw new InsufficientStockError(productId, variantRowId);
      await db.execute(sql`
        UPDATE "_products_v_version_variants" SET "stock" = GREATEST("stock" - ${qty}, 0)
        WHERE "_uuid" = ${variantRowId} AND "stock" IS NOT NULL
          AND "_parent_id" IN (SELECT "id" FROM "_products_v" WHERE "parent_id" = ${productId} AND "latest" = true)`);
    } else {
      const res = await db.execute(sql`
        UPDATE "products" SET "stock" = "stock" - ${qty}
        WHERE "id" = ${productId} AND "stock" IS NOT NULL AND "stock" >= ${qty}
        RETURNING "stock"`);
      if (!res.rows.length) throw new InsufficientStockError(productId);
      await db.execute(sql`
        UPDATE "_products_v" SET "version_stock" = GREATEST("version_stock" - ${qty}, 0)
        WHERE "parent_id" = ${productId} AND "latest" = true AND "version_stock" IS NOT NULL`);
    }
  }
}
