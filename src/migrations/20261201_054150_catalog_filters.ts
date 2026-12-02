import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { buildSearchText, computeDerived } from '../lib/catalog/derived'

// Bộ lọc sản phẩm: CHỈ THÊM bảng/cột/index mới (không đổi, không xoá dữ liệu cũ), sau đó điền giá trị
// cho các cột tính sẵn (price_min/max, has_price, in_stock_any, search_text, popularity) của sản phẩm đã có.
// Chất liệu / nhóm màu / kích thước (cm) để trống: admin bổ sung dần (form sản phẩm, sửa hàng loạt hoặc nhập Excel).

type Row = Record<string, unknown>
const n = (v: unknown) => (v === null || v === undefined || v === '' ? null : Number(v))

async function backfill(db: MigrateUpArgs['db']) {
  const rows = async (q: ReturnType<typeof sql>) => ((await db.execute(q)) as unknown as { rows: Row[] }).rows
  const products = await rows(sql`SELECT id, code, price, sale_price, stock FROM products`)
  if (!products.length) return
  const variants = await rows(sql`SELECT _parent_id, code, price, sale_price, in_stock, stock FROM products_variants`)
  const names = await rows(sql`SELECT _parent_id, name FROM products_locales`)
  const cats = await rows(sql`
    SELECT r.parent_id, cl.title FROM products_rels r
    JOIN categories_locales cl ON cl._parent_id = r.categories_id
    WHERE r.path = 'categories'`)
  const sold = await rows(sql`
    SELECT oi.product_id, SUM(oi.quantity) AS qty FROM orders_items oi
    JOIN orders o ON o.id = oi._parent_id
    WHERE o.status <> 'cancelled' AND oi.product_id IS NOT NULL
    GROUP BY oi.product_id`)

  for (const p of products) {
    const id = Number(p.id)
    const vs = variants.filter((v) => Number(v._parent_id) === id)
    const d = computeDerived({
      price: n(p.price),
      salePrice: n(p.sale_price),
      stock: n(p.stock),
      variants: vs.map((v) => ({ price: n(v.price), salePrice: n(v.sale_price), inStock: v.in_stock as boolean | null, stock: n(v.stock) })),
    })
    const searchText = buildSearchText({
      names: names.filter((x) => Number(x._parent_id) === id).map((x) => x.name as string),
      codes: [p.code as string, ...vs.map((v) => v.code as string)],
      categoryTitles: cats.filter((x) => Number(x.parent_id) === id).map((x) => x.title as string),
    })
    const popularity = Number(sold.find((x) => Number(x.product_id) === id)?.qty ?? 0)
    await db.execute(sql`
      UPDATE products SET price_min = ${d.priceMin}, price_max = ${d.priceMax}, has_price = ${d.hasPrice},
        in_stock_any = ${d.inStockAny}, search_text = ${searchText}, popularity = ${popularity}
      WHERE id = ${id}`)
    await db.execute(sql`
      UPDATE _products_v SET version_price_min = ${d.priceMin}, version_price_max = ${d.priceMax}, version_has_price = ${d.hasPrice},
        version_in_stock_any = ${d.inStockAny}, version_search_text = ${searchText}, version_popularity = ${popularity}
      WHERE parent_id = ${id} AND latest = true`)
  }
}

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_products_materials" AS ENUM('go-go-do', 'go-cam-xe', 'go-huong', 'go-oc-cho', 'go-soi', 'go-teak', 'go-thong', 'go-tu-nhien-khac', 'may-tre', 'vai', 'nhung', 'da', 'gom-su', 'kim-loai', 'da-marble', 'kinh');
  CREATE TYPE "public"."enum_products_colors" AS ENUM('go-tu-nhien', 'nau-tram', 'nau-do', 'den', 'trang-kem', 'xam', 'xanh-la', 'xanh-duong', 'do-cam', 'vang', 'hong');
  CREATE TYPE "public"."enum_products_variants_material_type" AS ENUM('go-go-do', 'go-cam-xe', 'go-huong', 'go-oc-cho', 'go-soi', 'go-teak', 'go-thong', 'go-tu-nhien-khac', 'may-tre', 'vai', 'nhung', 'da', 'gom-su', 'kim-loai', 'da-marble', 'kinh');
  CREATE TYPE "public"."enum_products_variants_color_family" AS ENUM('go-tu-nhien', 'nau-tram', 'nau-do', 'den', 'trang-kem', 'xam', 'xanh-la', 'xanh-duong', 'do-cam', 'vang', 'hong');
  CREATE TYPE "public"."enum__products_v_version_materials" AS ENUM('go-go-do', 'go-cam-xe', 'go-huong', 'go-oc-cho', 'go-soi', 'go-teak', 'go-thong', 'go-tu-nhien-khac', 'may-tre', 'vai', 'nhung', 'da', 'gom-su', 'kim-loai', 'da-marble', 'kinh');
  CREATE TYPE "public"."enum__products_v_version_colors" AS ENUM('go-tu-nhien', 'nau-tram', 'nau-do', 'den', 'trang-kem', 'xam', 'xanh-la', 'xanh-duong', 'do-cam', 'vang', 'hong');
  CREATE TYPE "public"."enum__products_v_version_variants_material_type" AS ENUM('go-go-do', 'go-cam-xe', 'go-huong', 'go-oc-cho', 'go-soi', 'go-teak', 'go-thong', 'go-tu-nhien-khac', 'may-tre', 'vai', 'nhung', 'da', 'gom-su', 'kim-loai', 'da-marble', 'kinh');
  CREATE TYPE "public"."enum__products_v_version_variants_color_family" AS ENUM('go-tu-nhien', 'nau-tram', 'nau-do', 'den', 'trang-kem', 'xam', 'xanh-la', 'xanh-duong', 'do-cam', 'vang', 'hong');
  CREATE TABLE "products_materials" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_products_materials",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_colors" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_products_colors",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_products_v_version_materials" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__products_v_version_materials",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_products_v_version_colors" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__products_v_version_colors",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  ALTER TABLE "products_variants" ADD COLUMN "material_type" "enum_products_variants_material_type";
  ALTER TABLE "products_variants" ADD COLUMN "color_family" "enum_products_variants_color_family";
  ALTER TABLE "products_variants" ADD COLUMN "length_cm" numeric;
  ALTER TABLE "products_variants" ADD COLUMN "width_cm" numeric;
  ALTER TABLE "products_variants" ADD COLUMN "height_cm" numeric;
  ALTER TABLE "products" ADD COLUMN "popularity" numeric DEFAULT 0;
  ALTER TABLE "products" ADD COLUMN "price_min" numeric;
  ALTER TABLE "products" ADD COLUMN "price_max" numeric;
  ALTER TABLE "products" ADD COLUMN "has_price" boolean;
  ALTER TABLE "products" ADD COLUMN "in_stock_any" boolean;
  ALTER TABLE "products" ADD COLUMN "search_text" varchar;
  ALTER TABLE "products" ADD COLUMN "length_cm" numeric;
  ALTER TABLE "products" ADD COLUMN "width_cm" numeric;
  ALTER TABLE "products" ADD COLUMN "height_cm" numeric;
  ALTER TABLE "_products_v_version_variants" ADD COLUMN "material_type" "enum__products_v_version_variants_material_type";
  ALTER TABLE "_products_v_version_variants" ADD COLUMN "color_family" "enum__products_v_version_variants_color_family";
  ALTER TABLE "_products_v_version_variants" ADD COLUMN "length_cm" numeric;
  ALTER TABLE "_products_v_version_variants" ADD COLUMN "width_cm" numeric;
  ALTER TABLE "_products_v_version_variants" ADD COLUMN "height_cm" numeric;
  ALTER TABLE "_products_v" ADD COLUMN "version_popularity" numeric DEFAULT 0;
  ALTER TABLE "_products_v" ADD COLUMN "version_price_min" numeric;
  ALTER TABLE "_products_v" ADD COLUMN "version_price_max" numeric;
  ALTER TABLE "_products_v" ADD COLUMN "version_has_price" boolean;
  ALTER TABLE "_products_v" ADD COLUMN "version_in_stock_any" boolean;
  ALTER TABLE "_products_v" ADD COLUMN "version_search_text" varchar;
  ALTER TABLE "_products_v" ADD COLUMN "version_length_cm" numeric;
  ALTER TABLE "_products_v" ADD COLUMN "version_width_cm" numeric;
  ALTER TABLE "_products_v" ADD COLUMN "version_height_cm" numeric;
  ALTER TABLE "products_materials" ADD CONSTRAINT "products_materials_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_colors" ADD CONSTRAINT "products_colors_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_materials" ADD CONSTRAINT "_products_v_version_materials_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_colors" ADD CONSTRAINT "_products_v_version_colors_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_materials_order_idx" ON "products_materials" USING btree ("order");
  CREATE INDEX "products_materials_parent_idx" ON "products_materials" USING btree ("parent_id");
  CREATE INDEX "products_colors_order_idx" ON "products_colors" USING btree ("order");
  CREATE INDEX "products_colors_parent_idx" ON "products_colors" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_materials_order_idx" ON "_products_v_version_materials" USING btree ("order");
  CREATE INDEX "_products_v_version_materials_parent_idx" ON "_products_v_version_materials" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_colors_order_idx" ON "_products_v_version_colors" USING btree ("order");
  CREATE INDEX "_products_v_version_colors_parent_idx" ON "_products_v_version_colors" USING btree ("parent_id");
  CREATE INDEX "products_sort_order_idx" ON "products" USING btree ("sort_order");
  CREATE INDEX "products_popularity_idx" ON "products" USING btree ("popularity");
  CREATE INDEX "products_price_min_idx" ON "products" USING btree ("price_min");
  CREATE INDEX "products_price_max_idx" ON "products" USING btree ("price_max");
  CREATE INDEX "products_has_price_idx" ON "products" USING btree ("has_price");
  CREATE INDEX "products_in_stock_any_idx" ON "products" USING btree ("in_stock_any");
  CREATE INDEX "products_length_cm_idx" ON "products" USING btree ("length_cm");
  CREATE INDEX "_products_v_version_version_sort_order_idx" ON "_products_v" USING btree ("version_sort_order");
  CREATE INDEX "_products_v_version_version_popularity_idx" ON "_products_v" USING btree ("version_popularity");
  CREATE INDEX "_products_v_version_version_price_min_idx" ON "_products_v" USING btree ("version_price_min");
  CREATE INDEX "_products_v_version_version_price_max_idx" ON "_products_v" USING btree ("version_price_max");
  CREATE INDEX "_products_v_version_version_has_price_idx" ON "_products_v" USING btree ("version_has_price");
  CREATE INDEX "_products_v_version_version_in_stock_any_idx" ON "_products_v" USING btree ("version_in_stock_any");
  CREATE INDEX "_products_v_version_version_length_cm_idx" ON "_products_v" USING btree ("version_length_cm");`)

  await backfill(db)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products_materials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_colors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_materials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_products_v_version_colors" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "products_materials" CASCADE;
  DROP TABLE "products_colors" CASCADE;
  DROP TABLE "_products_v_version_materials" CASCADE;
  DROP TABLE "_products_v_version_colors" CASCADE;
  DROP INDEX "products_sort_order_idx";
  DROP INDEX "products_popularity_idx";
  DROP INDEX "products_price_min_idx";
  DROP INDEX "products_price_max_idx";
  DROP INDEX "products_has_price_idx";
  DROP INDEX "products_in_stock_any_idx";
  DROP INDEX "products_length_cm_idx";
  DROP INDEX "_products_v_version_version_sort_order_idx";
  DROP INDEX "_products_v_version_version_popularity_idx";
  DROP INDEX "_products_v_version_version_price_min_idx";
  DROP INDEX "_products_v_version_version_price_max_idx";
  DROP INDEX "_products_v_version_version_has_price_idx";
  DROP INDEX "_products_v_version_version_in_stock_any_idx";
  DROP INDEX "_products_v_version_version_length_cm_idx";
  ALTER TABLE "products_variants" DROP COLUMN "material_type";
  ALTER TABLE "products_variants" DROP COLUMN "color_family";
  ALTER TABLE "products_variants" DROP COLUMN "length_cm";
  ALTER TABLE "products_variants" DROP COLUMN "width_cm";
  ALTER TABLE "products_variants" DROP COLUMN "height_cm";
  ALTER TABLE "products" DROP COLUMN "popularity";
  ALTER TABLE "products" DROP COLUMN "price_min";
  ALTER TABLE "products" DROP COLUMN "price_max";
  ALTER TABLE "products" DROP COLUMN "has_price";
  ALTER TABLE "products" DROP COLUMN "in_stock_any";
  ALTER TABLE "products" DROP COLUMN "search_text";
  ALTER TABLE "products" DROP COLUMN "length_cm";
  ALTER TABLE "products" DROP COLUMN "width_cm";
  ALTER TABLE "products" DROP COLUMN "height_cm";
  ALTER TABLE "_products_v_version_variants" DROP COLUMN "material_type";
  ALTER TABLE "_products_v_version_variants" DROP COLUMN "color_family";
  ALTER TABLE "_products_v_version_variants" DROP COLUMN "length_cm";
  ALTER TABLE "_products_v_version_variants" DROP COLUMN "width_cm";
  ALTER TABLE "_products_v_version_variants" DROP COLUMN "height_cm";
  ALTER TABLE "_products_v" DROP COLUMN "version_popularity";
  ALTER TABLE "_products_v" DROP COLUMN "version_price_min";
  ALTER TABLE "_products_v" DROP COLUMN "version_price_max";
  ALTER TABLE "_products_v" DROP COLUMN "version_has_price";
  ALTER TABLE "_products_v" DROP COLUMN "version_in_stock_any";
  ALTER TABLE "_products_v" DROP COLUMN "version_search_text";
  ALTER TABLE "_products_v" DROP COLUMN "version_length_cm";
  ALTER TABLE "_products_v" DROP COLUMN "version_width_cm";
  ALTER TABLE "_products_v" DROP COLUMN "version_height_cm";
  DROP TYPE "public"."enum_products_materials";
  DROP TYPE "public"."enum_products_colors";
  DROP TYPE "public"."enum_products_variants_material_type";
  DROP TYPE "public"."enum_products_variants_color_family";
  DROP TYPE "public"."enum__products_v_version_materials";
  DROP TYPE "public"."enum__products_v_version_colors";
  DROP TYPE "public"."enum__products_v_version_variants_material_type";
  DROP TYPE "public"."enum__products_v_version_variants_color_family";`)
}
