import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_orders_source" AS ENUM('admin', 'website');
  ALTER TABLE "products_variants" ADD COLUMN "stock" numeric;
  ALTER TABLE "products" ADD COLUMN "stock" numeric;
  ALTER TABLE "_products_v_version_variants" ADD COLUMN "stock" numeric;
  ALTER TABLE "_products_v" ADD COLUMN "version_stock" numeric;
  ALTER TABLE "orders" ADD COLUMN "source" "enum_orders_source" DEFAULT 'admin';
  ALTER TABLE "orders" ADD COLUMN "checkout_key" varchar;
  CREATE UNIQUE INDEX "orders_checkout_key_idx" ON "orders" USING btree ("checkout_key");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "orders_checkout_key_idx";
  ALTER TABLE "products_variants" DROP COLUMN "stock";
  ALTER TABLE "products" DROP COLUMN "stock";
  ALTER TABLE "_products_v_version_variants" DROP COLUMN "stock";
  ALTER TABLE "_products_v" DROP COLUMN "version_stock";
  ALTER TABLE "orders" DROP COLUMN "source";
  ALTER TABLE "orders" DROP COLUMN "checkout_key";
  DROP TYPE "public"."enum_orders_source";`)
}
