// "Phổ biến" = tổng số lượng đã bán của sản phẩm trong các đơn không bị huỷ (đơn web + đơn admin).
// Tính lại bằng SQL cho đúng các sản phẩm của đơn vừa tạo / sửa / xoá (kể cả khi đơn chuyển sang "Đã huỷ").
/* eslint-disable @typescript-eslint/no-explicit-any */
import { sql } from '@payloadcms/db-postgres';
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, Payload, PayloadRequest } from 'payload';

type Executor = { execute: (q: ReturnType<typeof sql>) => Promise<unknown> };

async function dbOf(payload: Payload, req: PayloadRequest): Promise<Executor> {
  const adapter = payload.db as unknown as { drizzle: Executor; sessions?: Record<string | number, { db: Executor }> };
  const id = req.transactionID ? await req.transactionID : undefined;
  return (id !== undefined && adapter.sessions?.[id]?.db) || adapter.drizzle;
}

const productIds = (doc: any): number[] =>
  (Array.isArray(doc?.items) ? doc.items : [])
    .map((i: any) => (i?.product && typeof i.product === 'object' ? i.product.id : i?.product))
    .map(Number)
    .filter((x: number) => Number.isInteger(x) && x > 0);

export async function refreshPopularity(payload: Payload, req: PayloadRequest, ids: number[]) {
  const unique = [...new Set(ids)];
  if (!unique.length) return;
  const db = await dbOf(payload, req);
  const list = sql.join(unique.map((id) => sql`${id}`), sql`, `);
  const total = sql`COALESCE((
    SELECT SUM(oi."quantity") FROM "orders_items" oi JOIN "orders" o ON o."id" = oi."_parent_id"
    WHERE oi."product_id" = p."id" AND o."status" <> 'cancelled'), 0)`;
  await db.execute(sql`UPDATE "products" p SET "popularity" = ${total} WHERE p."id" IN (${list})`);
  await db.execute(sql`
    UPDATE "_products_v" v SET "version_popularity" = p."popularity"
    FROM "products" p WHERE v."parent_id" = p."id" AND v."latest" = true AND p."id" IN (${list})`);
}

export const popularityAfterChange: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  try {
    await refreshPopularity(req.payload, req, [...productIds(doc), ...productIds(previousDoc)]);
  } catch (err) {
    req.payload.logger.warn({ err }, 'Không cập nhật được độ phổ biến sản phẩm');
  }
  return doc;
};

export const popularityAfterDelete: CollectionAfterDeleteHook = async ({ doc, req }) => {
  try {
    await refreshPopularity(req.payload, req, productIds(doc));
  } catch (err) {
    req.payload.logger.warn({ err }, 'Không cập nhật được độ phổ biến sản phẩm');
  }
  return doc;
};
