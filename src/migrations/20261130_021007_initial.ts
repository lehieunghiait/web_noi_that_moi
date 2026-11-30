import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('vi', 'en');
  CREATE TYPE "public"."enum_products_availability" AS ENUM('in-stock', 'new', 'made-to-order');
  CREATE TYPE "public"."enum_products_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__products_v_version_availability" AS ENUM('in-stock', 'new', 'made-to-order');
  CREATE TYPE "public"."enum__products_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__products_v_published_locale" AS ENUM('vi', 'en');
  CREATE TYPE "public"."enum_product_imports_mode" AS ENUM('upsert', 'create', 'update');
  CREATE TYPE "public"."enum_product_imports_publish_mode" AS ENUM('published', 'draft');
  CREATE TYPE "public"."enum_product_imports_status" AS ENUM('success', 'partial', 'failed', 'checked');
  CREATE TYPE "public"."enum_product_collections_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__product_collections_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__product_collections_v_published_locale" AS ENUM('vi', 'en');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum_pages_blocks_hero_buttons_action" AS ENUM('link', 'booking', 'phone', 'zalo');
  CREATE TYPE "public"."enum_pages_blocks_hero_buttons_style" AS ENUM('primary', 'outline', 'text');
  CREATE TYPE "public"."enum_pages_blocks_banner_variant" AS ENUM('wide', 'imageLeft', 'imageRight', 'strip');
  CREATE TYPE "public"."enum_pages_blocks_featured_collections_small_source" AS ENUM('collection', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_featured_collections_main_source" AS ENUM('collection', 'manual');
  CREATE TYPE "public"."enum_pages_blocks_cta_buttons_action" AS ENUM('link', 'booking', 'phone', 'zalo');
  CREATE TYPE "public"."enum_pages_blocks_cta_buttons_style" AS ENUM('primary', 'outline', 'text');
  CREATE TYPE "public"."enum_pages_blocks_cta_theme" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum_pages_page_type" AS ENUM('page', 'policy');
  CREATE TYPE "public"."enum_pages_policy_type" AS ENUM('returns', 'warranty', 'shipping', 'payment', 'purchase', 'privacy', 'other');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_buttons_action" AS ENUM('link', 'booking', 'phone', 'zalo');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_buttons_style" AS ENUM('primary', 'outline', 'text');
  CREATE TYPE "public"."enum__pages_v_blocks_banner_variant" AS ENUM('wide', 'imageLeft', 'imageRight', 'strip');
  CREATE TYPE "public"."enum__pages_v_blocks_featured_collections_small_source" AS ENUM('collection', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_featured_collections_main_source" AS ENUM('collection', 'manual');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_buttons_action" AS ENUM('link', 'booking', 'phone', 'zalo');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_buttons_style" AS ENUM('primary', 'outline', 'text');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_theme" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum__pages_v_version_page_type" AS ENUM('page', 'policy');
  CREATE TYPE "public"."enum__pages_v_version_policy_type" AS ENUM('returns', 'warranty', 'shipping', 'payment', 'purchase', 'privacy', 'other');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('vi', 'en');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('vi', 'en');
  CREATE TYPE "public"."enum_leads_status_history_from" AS ENUM('new', 'contacted', 'booked', 'visited', 'converted', 'dropped');
  CREATE TYPE "public"."enum_leads_status_history_to" AS ENUM('new', 'contacted', 'booked', 'visited', 'converted', 'dropped');
  CREATE TYPE "public"."enum_leads_type" AS ENUM('consult', 'quote', 'custom-order', 'showroom-booking');
  CREATE TYPE "public"."enum_leads_source" AS ENUM('website', 'zalo', 'facebook', 'phone', 'walk-in', 'other');
  CREATE TYPE "public"."enum_leads_status" AS ENUM('new', 'contacted', 'booked', 'visited', 'converted', 'dropped');
  CREATE TYPE "public"."enum_appointments_status" AS ENUM('scheduled', 'confirmed', 'visited', 'no-show', 'cancelled');
  CREATE TYPE "public"."enum_orders_payment_method" AS ENUM('bank-transfer', 'cash', 'cod');
  CREATE TYPE "public"."enum_orders_payment_status" AS ENUM('pending', 'confirmed', 'refunded');
  CREATE TYPE "public"."enum_orders_status" AS ENUM('new', 'processing', 'delivering', 'completed', 'cancelled');
  CREATE TYPE "public"."enum_users_roles" AS ENUM('admin', 'sale');
  CREATE TYPE "public"."enum_audit_logs_action" AS ENUM('create', 'update', 'delete');
  CREATE TYPE "public"."enum_site_settings_opening_hours_day_of_week" AS ENUM('0', '1', '2', '3', '4', '5', '6');
  CREATE TYPE "public"."enum_homepage_blocks_hero_buttons_action" AS ENUM('link', 'booking', 'phone', 'zalo');
  CREATE TYPE "public"."enum_homepage_blocks_hero_buttons_style" AS ENUM('primary', 'outline', 'text');
  CREATE TYPE "public"."enum_homepage_blocks_featured_collections_small_source" AS ENUM('collection', 'manual');
  CREATE TYPE "public"."enum_homepage_blocks_featured_collections_main_source" AS ENUM('collection', 'manual');
  CREATE TYPE "public"."enum_homepage_blocks_banner_variant" AS ENUM('wide', 'imageLeft', 'imageRight', 'strip');
  CREATE TYPE "public"."enum_homepage_blocks_cta_buttons_action" AS ENUM('link', 'booking', 'phone', 'zalo');
  CREATE TYPE "public"."enum_homepage_blocks_cta_buttons_style" AS ENUM('primary', 'outline', 'text');
  CREATE TYPE "public"."enum_homepage_blocks_cta_theme" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum_homepage_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum_homepage_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__homepage_v_blocks_hero_buttons_action" AS ENUM('link', 'booking', 'phone', 'zalo');
  CREATE TYPE "public"."enum__homepage_v_blocks_hero_buttons_style" AS ENUM('primary', 'outline', 'text');
  CREATE TYPE "public"."enum__homepage_v_blocks_featured_collections_small_source" AS ENUM('collection', 'manual');
  CREATE TYPE "public"."enum__homepage_v_blocks_featured_collections_main_source" AS ENUM('collection', 'manual');
  CREATE TYPE "public"."enum__homepage_v_blocks_banner_variant" AS ENUM('wide', 'imageLeft', 'imageRight', 'strip');
  CREATE TYPE "public"."enum__homepage_v_blocks_cta_buttons_action" AS ENUM('link', 'booking', 'phone', 'zalo');
  CREATE TYPE "public"."enum__homepage_v_blocks_cta_buttons_style" AS ENUM('primary', 'outline', 'text');
  CREATE TYPE "public"."enum__homepage_v_blocks_cta_theme" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum__homepage_v_blocks_rich_text_width" AS ENUM('narrow', 'wide');
  CREATE TYPE "public"."enum__homepage_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__homepage_v_published_locale" AS ENUM('vi', 'en');
  CREATE TYPE "public"."enum_footer_social_links_platform" AS ENUM('facebook', 'instagram', 'zalo', 'tiktok', 'youtube', 'pinterest');
  CREATE TABLE "products_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "products_specs_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "products_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"price" numeric,
  	"sale_price" numeric,
  	"image_id" integer,
  	"in_stock" boolean DEFAULT true
  );
  
  CREATE TABLE "products_variants_locales" (
  	"size" varchar,
  	"color" varchar,
  	"material" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"slug" varchar,
  	"availability" "enum_products_availability" DEFAULT 'in-stock',
  	"featured" boolean DEFAULT false,
  	"sort_order" numeric DEFAULT 0,
  	"price" numeric,
  	"sale_price" numeric,
  	"featured_image_id" integer,
  	"video_id" integer,
  	"video_url" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_products_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "products_locales" (
  	"name" varchar,
  	"material" varchar,
  	"short_description" varchar,
  	"description" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "products_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"categories_id" integer,
  	"product_collections_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "_products_v_version_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_specs_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_products_v_version_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"price" numeric,
  	"sale_price" numeric,
  	"image_id" integer,
  	"in_stock" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_products_v_version_variants_locales" (
  	"size" varchar,
  	"color" varchar,
  	"material" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_products_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_code" varchar,
  	"version_slug" varchar,
  	"version_availability" "enum__products_v_version_availability" DEFAULT 'in-stock',
  	"version_featured" boolean DEFAULT false,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_price" numeric,
  	"version_sale_price" numeric,
  	"version_featured_image_id" integer,
  	"version_video_id" integer,
  	"version_video_url" varchar,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__products_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__products_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_products_v_locales" (
  	"version_name" varchar,
  	"version_material" varchar,
  	"version_short_description" varchar,
  	"version_description" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_products_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"categories_id" integer,
  	"product_collections_id" integer,
  	"products_id" integer
  );
  
  CREATE TABLE "product_imports_row_errors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"row" numeric,
  	"code" varchar,
  	"message" varchar
  );
  
  CREATE TABLE "product_imports" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"mode" "enum_product_imports_mode" DEFAULT 'upsert' NOT NULL,
  	"publish_mode" "enum_product_imports_publish_mode" DEFAULT 'published' NOT NULL,
  	"dry_run" boolean DEFAULT false,
  	"note" varchar,
  	"status" "enum_product_imports_status",
  	"total_rows" numeric,
  	"created" numeric,
  	"updated" numeric,
  	"skipped" numeric,
  	"failed" numeric,
  	"imported_by_id" integer,
  	"details" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"parent_id" integer,
  	"image_id" integer,
  	"order" numeric DEFAULT 0,
  	"show_in_mega_menu" boolean DEFAULT true,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "categories_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "product_collections" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"cover_image_id" integer,
  	"featured" boolean DEFAULT false,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_product_collections_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "product_collections_locales" (
  	"title" varchar,
  	"kicker" varchar,
  	"description" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "product_collections_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer
  );
  
  CREATE TABLE "_product_collections_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_cover_image_id" integer,
  	"version_featured" boolean DEFAULT false,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__product_collections_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__product_collections_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_product_collections_v_locales" (
  	"version_title" varchar,
  	"version_kicker" varchar,
  	"version_description" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_product_collections_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_large_url" varchar,
  	"sizes_large_width" numeric,
  	"sizes_large_height" numeric,
  	"sizes_large_mime_type" varchar,
  	"sizes_large_filesize" numeric,
  	"sizes_large_filename" varchar
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" "enum_pages_blocks_rich_text_width" DEFAULT 'narrow',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_hero_slides_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"action" "enum_pages_blocks_hero_buttons_action" DEFAULT 'link',
  	"href" varchar,
  	"style" "enum_pages_blocks_hero_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_hero_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_hero_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"picks_heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"variant" "enum_pages_blocks_banner_variant" DEFAULT 'wide',
  	"active_from" timestamp(3) with time zone,
  	"active_until" timestamp(3) with time zone,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_banner_locales" (
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_featured_collections_small" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_pages_blocks_featured_collections_small_source" DEFAULT 'collection',
  	"collection_id" integer,
  	"image_id" integer,
  	"href" varchar,
  	"cutout" boolean DEFAULT false,
  	"image_position" varchar
  );
  
  CREATE TABLE "pages_blocks_featured_collections_small_locales" (
  	"title" varchar,
  	"kicker" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_featured_collections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"main_source" "enum_pages_blocks_featured_collections_main_source" DEFAULT 'collection',
  	"main_collection_id" integer,
  	"main_image_id" integer,
  	"main_href" varchar,
  	"main_cutout" boolean DEFAULT false,
  	"main_image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_featured_collections_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"main_link_label" varchar,
  	"main_title" varchar,
  	"main_kicker" varchar,
  	"main_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_styles_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_styles_items_locales" (
  	"name" varchar,
  	"desc" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_styles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_styles_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_spaces_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category_id" integer,
  	"href" varchar,
  	"image_id" integer,
  	"cutout" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_spaces_items_locales" (
  	"name" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_spaces" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_spaces_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_featured_products_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_featured_products_tabs_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_featured_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_featured_products_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_journal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_journal_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_brand_story_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_brand_story_facts_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_brand_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_brand_story_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"alt" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"action" "enum_pages_blocks_cta_buttons_action" DEFAULT 'link',
  	"href" varchar,
  	"style" "enum_pages_blocks_cta_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_cta_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"theme" "enum_pages_blocks_cta_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"page_type" "enum_pages_page_type" DEFAULT 'page',
  	"policy_type" "enum_pages_policy_type",
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" "enum__pages_v_blocks_rich_text_width" DEFAULT 'narrow',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_slides_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"action" "enum__pages_v_blocks_hero_buttons_action" DEFAULT 'link',
  	"href" varchar,
  	"style" "enum__pages_v_blocks_hero_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"picks_heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"variant" "enum__pages_v_blocks_banner_variant" DEFAULT 'wide',
  	"active_from" timestamp(3) with time zone,
  	"active_until" timestamp(3) with time zone,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_banner_locales" (
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_featured_collections_small" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__pages_v_blocks_featured_collections_small_source" DEFAULT 'collection',
  	"collection_id" integer,
  	"image_id" integer,
  	"href" varchar,
  	"cutout" boolean DEFAULT false,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_featured_collections_small_locales" (
  	"title" varchar,
  	"kicker" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_featured_collections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"main_source" "enum__pages_v_blocks_featured_collections_main_source" DEFAULT 'collection',
  	"main_collection_id" integer,
  	"main_image_id" integer,
  	"main_href" varchar,
  	"main_cutout" boolean DEFAULT false,
  	"main_image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_featured_collections_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"main_link_label" varchar,
  	"main_title" varchar,
  	"main_kicker" varchar,
  	"main_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_styles_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_styles_items_locales" (
  	"name" varchar,
  	"desc" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_styles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_styles_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_spaces_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category_id" integer,
  	"href" varchar,
  	"image_id" integer,
  	"cutout" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_spaces_items_locales" (
  	"name" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_spaces" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_spaces_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_featured_products_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_featured_products_tabs_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_featured_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_featured_products_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_journal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_journal_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_brand_story_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_brand_story_facts_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_brand_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_brand_story_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"alt" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"action" "enum__pages_v_blocks_cta_buttons_action" DEFAULT 'link',
  	"href" varchar,
  	"style" "enum__pages_v_blocks_cta_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"theme" "enum__pages_v_blocks_cta_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_page_type" "enum__pages_v_version_page_type" DEFAULT 'page',
  	"version_policy_type" "enum__pages_v_version_policy_type",
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pages_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"cover_image_id" integer,
  	"cover_cutout" boolean DEFAULT false,
  	"author_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"category" varchar,
  	"excerpt" varchar,
  	"content" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_cover_image_id" integer,
  	"version_cover_cutout" boolean DEFAULT false,
  	"version_author_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__posts_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_category" varchar,
  	"version_excerpt" varchar,
  	"version_content" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer
  );
  
  CREATE TABLE "leads_notes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar NOT NULL,
  	"author_id" integer,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "leads_status_history" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"from" "enum_leads_status_history_from",
  	"to" "enum_leads_status_history_to",
  	"by_id" integer,
  	"at" timestamp(3) with time zone
  );
  
  CREATE TABLE "leads" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum_leads_type" DEFAULT 'consult' NOT NULL,
  	"name" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"email" varchar,
  	"message" varchar,
  	"product_id" integer,
  	"product_text" varchar,
  	"preferred_date" timestamp(3) with time zone,
  	"preferred_time" varchar,
  	"source" "enum_leads_source" DEFAULT 'website',
  	"status" "enum_leads_status" DEFAULT 'new' NOT NULL,
  	"assigned_to_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "appointments" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"lead_id" integer,
  	"customer_name" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"scheduled_at" timestamp(3) with time zone NOT NULL,
  	"product_id" integer,
  	"product_text" varchar,
  	"status" "enum_appointments_status" DEFAULT 'scheduled' NOT NULL,
  	"assigned_to_id" integer,
  	"note" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "orders_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer,
  	"variant_code" varchar,
  	"description" varchar,
  	"quantity" numeric DEFAULT 1 NOT NULL,
  	"unit_price" numeric,
  	"line_total" numeric
  );
  
  CREATE TABLE "orders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order_number" varchar,
  	"lead_id" integer,
  	"customer_name" varchar NOT NULL,
  	"customer_phone" varchar NOT NULL,
  	"customer_email" varchar,
  	"customer_address" varchar,
  	"shipping_fee" numeric DEFAULT 0,
  	"discount" numeric DEFAULT 0,
  	"total" numeric,
  	"payment_method" "enum_orders_payment_method" DEFAULT 'bank-transfer',
  	"transfer_reference" varchar,
  	"transfer_proof_id" integer,
  	"payment_status" "enum_orders_payment_status" DEFAULT 'pending' NOT NULL,
  	"payment_confirmed_by_id" integer,
  	"payment_confirmed_at" timestamp(3) with time zone,
  	"status" "enum_orders_status" DEFAULT 'new' NOT NULL,
  	"assigned_to_id" integer,
  	"notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"phone" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "audit_logs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"action" "enum_audit_logs_action" NOT NULL,
  	"entity" varchar NOT NULL,
  	"doc_id" varchar,
  	"user_id" integer,
  	"changes" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer,
  	"product_imports_id" integer,
  	"categories_id" integer,
  	"product_collections_id" integer,
  	"media_id" integer,
  	"pages_id" integer,
  	"posts_id" integer,
  	"leads_id" integer,
  	"appointments_id" integer,
  	"orders_id" integer,
  	"users_id" integer,
  	"audit_logs_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings_opening_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"day_of_week" "enum_site_settings_opening_hours_day_of_week" NOT NULL,
  	"open" numeric,
  	"close" numeric,
  	"closed" boolean DEFAULT false
  );
  
  CREATE TABLE "site_settings_notification_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"tax_id" varchar,
  	"phone" varchar NOT NULL,
  	"phone_display" varchar,
  	"email" varchar,
  	"zalo" varchar,
  	"facebook" varchar,
  	"instagram" varchar,
  	"maps" varchar,
  	"geo_lat" numeric,
  	"geo_lng" numeric,
  	"bank_transfer_bank_name" varchar,
  	"bank_transfer_account_number" varchar,
  	"bank_transfer_account_name" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_locales" (
  	"company" varchar,
  	"promo" varchar,
  	"address" varchar,
  	"address_short" varchar,
  	"hours_text" varchar,
  	"bank_transfer_transfer_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "homepage_blocks_hero_slides_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"action" "enum_homepage_blocks_hero_buttons_action" DEFAULT 'link',
  	"href" varchar,
  	"style" "enum_homepage_blocks_hero_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "homepage_blocks_hero_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_hero_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"picks_heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_featured_collections_small" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_homepage_blocks_featured_collections_small_source" DEFAULT 'collection',
  	"collection_id" integer,
  	"image_id" integer,
  	"href" varchar,
  	"cutout" boolean DEFAULT false,
  	"image_position" varchar
  );
  
  CREATE TABLE "homepage_blocks_featured_collections_small_locales" (
  	"title" varchar,
  	"kicker" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_featured_collections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"main_source" "enum_homepage_blocks_featured_collections_main_source" DEFAULT 'collection',
  	"main_collection_id" integer,
  	"main_image_id" integer,
  	"main_href" varchar,
  	"main_cutout" boolean DEFAULT false,
  	"main_image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_featured_collections_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"main_link_label" varchar,
  	"main_title" varchar,
  	"main_kicker" varchar,
  	"main_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_styles_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"href" varchar
  );
  
  CREATE TABLE "homepage_blocks_styles_items_locales" (
  	"name" varchar,
  	"desc" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_styles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_styles_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_featured_products_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_featured_products_tabs_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_featured_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_featured_products_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_spaces_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category_id" integer,
  	"href" varchar,
  	"image_id" integer,
  	"cutout" boolean DEFAULT false
  );
  
  CREATE TABLE "homepage_blocks_spaces_items_locales" (
  	"name" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_spaces" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_spaces_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_journal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_journal_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_brand_story_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_brand_story_facts_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_brand_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_brand_story_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"alt" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"variant" "enum_homepage_blocks_banner_variant" DEFAULT 'wide',
  	"active_from" timestamp(3) with time zone,
  	"active_until" timestamp(3) with time zone,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_banner_locales" (
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"action" "enum_homepage_blocks_cta_buttons_action" DEFAULT 'link',
  	"href" varchar,
  	"style" "enum_homepage_blocks_cta_buttons_style" DEFAULT 'primary'
  );
  
  CREATE TABLE "homepage_blocks_cta_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"theme" "enum_homepage_blocks_cta_theme" DEFAULT 'light',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_cta_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" "enum_homepage_blocks_rich_text_width" DEFAULT 'narrow',
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_rich_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_image_id" integer,
  	"_status" "enum_homepage_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "homepage_locales" (
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "homepage_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "_homepage_v_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_hero_slides_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"action" "enum__homepage_v_blocks_hero_buttons_action" DEFAULT 'link',
  	"href" varchar,
  	"style" "enum__homepage_v_blocks_hero_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_hero_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_hero_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"subheading" varchar,
  	"picks_heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_featured_collections_small" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__homepage_v_blocks_featured_collections_small_source" DEFAULT 'collection',
  	"collection_id" integer,
  	"image_id" integer,
  	"href" varchar,
  	"cutout" boolean DEFAULT false,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_featured_collections_small_locales" (
  	"title" varchar,
  	"kicker" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_featured_collections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"main_source" "enum__homepage_v_blocks_featured_collections_main_source" DEFAULT 'collection',
  	"main_collection_id" integer,
  	"main_image_id" integer,
  	"main_href" varchar,
  	"main_cutout" boolean DEFAULT false,
  	"main_image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_featured_collections_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"main_link_label" varchar,
  	"main_title" varchar,
  	"main_kicker" varchar,
  	"main_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_styles_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_styles_items_locales" (
  	"name" varchar,
  	"desc" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_styles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_styles_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_featured_products_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_featured_products_tabs_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_featured_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_featured_products_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_spaces_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category_id" integer,
  	"href" varchar,
  	"image_id" integer,
  	"cutout" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_spaces_items_locales" (
  	"name" varchar,
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_spaces" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_spaces_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_journal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"view_all_href" varchar,
  	"view_all_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_journal_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_brand_story_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_brand_story_facts_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_brand_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_brand_story_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"alt" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_href" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"variant" "enum__homepage_v_blocks_banner_variant" DEFAULT 'wide',
  	"active_from" timestamp(3) with time zone,
  	"active_until" timestamp(3) with time zone,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_banner_locales" (
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"action" "enum__homepage_v_blocks_cta_buttons_action" DEFAULT 'link',
  	"href" varchar,
  	"style" "enum__homepage_v_blocks_cta_buttons_style" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_cta_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_image_id" integer,
  	"theme" "enum__homepage_v_blocks_cta_theme" DEFAULT 'light',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_cta_locales" (
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" "enum__homepage_v_blocks_rich_text_width" DEFAULT 'narrow',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_rich_text_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_image_id" integer,
  	"version__status" "enum__homepage_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__homepage_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_homepage_v_locales" (
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"products_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "navigation_main_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_main_nav_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_mega_menu_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar
  );
  
  CREATE TABLE "navigation_mega_menu_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_mega_menu" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "navigation_mega_menu_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "footer_columns_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_footer_social_links_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_social_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_locales" (
  	"about" varchar,
  	"copyright" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "products_specs" ADD CONSTRAINT "products_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_specs_locales" ADD CONSTRAINT "products_specs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_variants" ADD CONSTRAINT "products_variants_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_variants" ADD CONSTRAINT "products_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_variants_locales" ADD CONSTRAINT "products_variants_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_locales" ADD CONSTRAINT "products_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_product_collections_fk" FOREIGN KEY ("product_collections_id") REFERENCES "public"."product_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_specs" ADD CONSTRAINT "_products_v_version_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_specs_locales" ADD CONSTRAINT "_products_v_version_specs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v_version_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_variants" ADD CONSTRAINT "_products_v_version_variants_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_version_variants" ADD CONSTRAINT "_products_v_version_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_version_variants_locales" ADD CONSTRAINT "_products_v_version_variants_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v_version_variants"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_parent_id_products_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_featured_image_id_media_id_fk" FOREIGN KEY ("version_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_video_id_media_id_fk" FOREIGN KEY ("version_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v" ADD CONSTRAINT "_products_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_products_v_locales" ADD CONSTRAINT "_products_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_products_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_product_collections_fk" FOREIGN KEY ("product_collections_id") REFERENCES "public"."product_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_products_v_rels" ADD CONSTRAINT "_products_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_imports_row_errors" ADD CONSTRAINT "product_imports_row_errors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_imports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_imports" ADD CONSTRAINT "product_imports_imported_by_id_users_id_fk" FOREIGN KEY ("imported_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_parent_id_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories_locales" ADD CONSTRAINT "categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_collections" ADD CONSTRAINT "product_collections_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_collections" ADD CONSTRAINT "product_collections_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_collections_locales" ADD CONSTRAINT "product_collections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."product_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_collections_rels" ADD CONSTRAINT "product_collections_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."product_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_collections_rels" ADD CONSTRAINT "product_collections_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_product_collections_v" ADD CONSTRAINT "_product_collections_v_parent_id_product_collections_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."product_collections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_product_collections_v" ADD CONSTRAINT "_product_collections_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_product_collections_v" ADD CONSTRAINT "_product_collections_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_product_collections_v_locales" ADD CONSTRAINT "_product_collections_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_product_collections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_product_collections_v_rels" ADD CONSTRAINT "_product_collections_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_product_collections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_product_collections_v_rels" ADD CONSTRAINT "_product_collections_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_locales" ADD CONSTRAINT "pages_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slides" ADD CONSTRAINT "pages_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slides" ADD CONSTRAINT "pages_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slides_locales" ADD CONSTRAINT "pages_blocks_hero_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_buttons" ADD CONSTRAINT "pages_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_buttons_locales" ADD CONSTRAINT "pages_blocks_hero_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_locales" ADD CONSTRAINT "pages_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_banner" ADD CONSTRAINT "pages_blocks_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_banner" ADD CONSTRAINT "pages_blocks_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_banner_locales" ADD CONSTRAINT "pages_blocks_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_collections_small" ADD CONSTRAINT "pages_blocks_featured_collections_small_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_collections_small" ADD CONSTRAINT "pages_blocks_featured_collections_small_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_featured_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_collections_small" ADD CONSTRAINT "pages_blocks_featured_collections_small_collection__b831b200_fk" FOREIGN KEY ("collection_id") REFERENCES "public"."product_collections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_collections_small_locales" ADD CONSTRAINT "pages_blocks_featured_collections_small_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_featured_collections_small"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_collections" ADD CONSTRAINT "pages_blocks_featured_collections_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_collections" ADD CONSTRAINT "pages_blocks_featured_collections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_collections" ADD CONSTRAINT "pages_blocks_featured_collections_main_collection_i_5ce56bce_fk" FOREIGN KEY ("main_collection_id") REFERENCES "public"."product_collections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_collections_locales" ADD CONSTRAINT "pages_blocks_featured_collections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_featured_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_styles_items" ADD CONSTRAINT "pages_blocks_styles_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_styles_items" ADD CONSTRAINT "pages_blocks_styles_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_styles_items_locales" ADD CONSTRAINT "pages_blocks_styles_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_styles_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_styles" ADD CONSTRAINT "pages_blocks_styles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_styles_locales" ADD CONSTRAINT "pages_blocks_styles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_spaces_items" ADD CONSTRAINT "pages_blocks_spaces_items_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_spaces_items" ADD CONSTRAINT "pages_blocks_spaces_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_spaces_items" ADD CONSTRAINT "pages_blocks_spaces_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_spaces_items_locales" ADD CONSTRAINT "pages_blocks_spaces_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_spaces_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_spaces" ADD CONSTRAINT "pages_blocks_spaces_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_spaces_locales" ADD CONSTRAINT "pages_blocks_spaces_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_products_tabs" ADD CONSTRAINT "pages_blocks_featured_products_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_featured_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_products_tabs_locales" ADD CONSTRAINT "pages_blocks_featured_products_tabs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_featured_products_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_products" ADD CONSTRAINT "pages_blocks_featured_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_products_locales" ADD CONSTRAINT "pages_blocks_featured_products_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_featured_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_journal" ADD CONSTRAINT "pages_blocks_journal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_journal_locales" ADD CONSTRAINT "pages_blocks_journal_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_journal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_brand_story_facts" ADD CONSTRAINT "pages_blocks_brand_story_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_brand_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_brand_story_facts_locales" ADD CONSTRAINT "pages_blocks_brand_story_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_brand_story_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_brand_story" ADD CONSTRAINT "pages_blocks_brand_story_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_brand_story" ADD CONSTRAINT "pages_blocks_brand_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_brand_story_locales" ADD CONSTRAINT "pages_blocks_brand_story_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_brand_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_buttons" ADD CONSTRAINT "pages_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_buttons_locales" ADD CONSTRAINT "pages_blocks_cta_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_locales" ADD CONSTRAINT "pages_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text_locales" ADD CONSTRAINT "_pages_v_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides_locales" ADD CONSTRAINT "_pages_v_blocks_hero_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_buttons" ADD CONSTRAINT "_pages_v_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_buttons_locales" ADD CONSTRAINT "_pages_v_blocks_hero_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_locales" ADD CONSTRAINT "_pages_v_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_banner" ADD CONSTRAINT "_pages_v_blocks_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_banner" ADD CONSTRAINT "_pages_v_blocks_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_banner_locales" ADD CONSTRAINT "_pages_v_blocks_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_collections_small" ADD CONSTRAINT "_pages_v_blocks_featured_collections_small_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_collections_small" ADD CONSTRAINT "_pages_v_blocks_featured_collections_small_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_featured_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_collections_small" ADD CONSTRAINT "_pages_v_blocks_featured_collections_small_collecti_622b337c_fk" FOREIGN KEY ("collection_id") REFERENCES "public"."product_collections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_collections_small_locales" ADD CONSTRAINT "_pages_v_blocks_featured_collections_small_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_featured_collections_small"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_collections" ADD CONSTRAINT "_pages_v_blocks_featured_collections_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_collections" ADD CONSTRAINT "_pages_v_blocks_featured_collections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_collections" ADD CONSTRAINT "_pages_v_blocks_featured_collections_main_collectio_ad29205a_fk" FOREIGN KEY ("main_collection_id") REFERENCES "public"."product_collections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_collections_locales" ADD CONSTRAINT "_pages_v_blocks_featured_collections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_featured_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_styles_items" ADD CONSTRAINT "_pages_v_blocks_styles_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_styles_items" ADD CONSTRAINT "_pages_v_blocks_styles_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_styles_items_locales" ADD CONSTRAINT "_pages_v_blocks_styles_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_styles_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_styles" ADD CONSTRAINT "_pages_v_blocks_styles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_styles_locales" ADD CONSTRAINT "_pages_v_blocks_styles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spaces_items" ADD CONSTRAINT "_pages_v_blocks_spaces_items_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spaces_items" ADD CONSTRAINT "_pages_v_blocks_spaces_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spaces_items" ADD CONSTRAINT "_pages_v_blocks_spaces_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spaces_items_locales" ADD CONSTRAINT "_pages_v_blocks_spaces_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_spaces_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spaces" ADD CONSTRAINT "_pages_v_blocks_spaces_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spaces_locales" ADD CONSTRAINT "_pages_v_blocks_spaces_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_products_tabs" ADD CONSTRAINT "_pages_v_blocks_featured_products_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_featured_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_products_tabs_locales" ADD CONSTRAINT "_pages_v_blocks_featured_products_tabs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_featured_products_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_products" ADD CONSTRAINT "_pages_v_blocks_featured_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_products_locales" ADD CONSTRAINT "_pages_v_blocks_featured_products_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_featured_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_journal" ADD CONSTRAINT "_pages_v_blocks_journal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_journal_locales" ADD CONSTRAINT "_pages_v_blocks_journal_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_journal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_brand_story_facts" ADD CONSTRAINT "_pages_v_blocks_brand_story_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_brand_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_brand_story_facts_locales" ADD CONSTRAINT "_pages_v_blocks_brand_story_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_brand_story_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_brand_story" ADD CONSTRAINT "_pages_v_blocks_brand_story_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_brand_story" ADD CONSTRAINT "_pages_v_blocks_brand_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_brand_story_locales" ADD CONSTRAINT "_pages_v_blocks_brand_story_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_brand_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_buttons" ADD CONSTRAINT "_pages_v_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_buttons_locales" ADD CONSTRAINT "_pages_v_blocks_cta_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_locales" ADD CONSTRAINT "_pages_v_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_author_id_users_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "leads_notes" ADD CONSTRAINT "leads_notes_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leads_notes" ADD CONSTRAINT "leads_notes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "leads_status_history" ADD CONSTRAINT "leads_status_history_by_id_users_id_fk" FOREIGN KEY ("by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leads_status_history" ADD CONSTRAINT "leads_status_history_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "leads" ADD CONSTRAINT "leads_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "leads" ADD CONSTRAINT "leads_assigned_to_id_users_id_fk" FOREIGN KEY ("assigned_to_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "appointments" ADD CONSTRAINT "appointments_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "appointments" ADD CONSTRAINT "appointments_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "appointments" ADD CONSTRAINT "appointments_assigned_to_id_users_id_fk" FOREIGN KEY ("assigned_to_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders_items" ADD CONSTRAINT "orders_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "orders" ADD CONSTRAINT "orders_lead_id_leads_id_fk" FOREIGN KEY ("lead_id") REFERENCES "public"."leads"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders" ADD CONSTRAINT "orders_transfer_proof_id_media_id_fk" FOREIGN KEY ("transfer_proof_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders" ADD CONSTRAINT "orders_payment_confirmed_by_id_users_id_fk" FOREIGN KEY ("payment_confirmed_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "orders" ADD CONSTRAINT "orders_assigned_to_id_users_id_fk" FOREIGN KEY ("assigned_to_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_product_imports_fk" FOREIGN KEY ("product_imports_id") REFERENCES "public"."product_imports"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_product_collections_fk" FOREIGN KEY ("product_collections_id") REFERENCES "public"."product_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_leads_fk" FOREIGN KEY ("leads_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_appointments_fk" FOREIGN KEY ("appointments_id") REFERENCES "public"."appointments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_orders_fk" FOREIGN KEY ("orders_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_audit_logs_fk" FOREIGN KEY ("audit_logs_id") REFERENCES "public"."audit_logs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_opening_hours" ADD CONSTRAINT "site_settings_opening_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_notification_emails" ADD CONSTRAINT "site_settings_notification_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_slides" ADD CONSTRAINT "homepage_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_slides" ADD CONSTRAINT "homepage_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_slides_locales" ADD CONSTRAINT "homepage_blocks_hero_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_buttons" ADD CONSTRAINT "homepage_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_buttons_locales" ADD CONSTRAINT "homepage_blocks_hero_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero" ADD CONSTRAINT "homepage_blocks_hero_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero" ADD CONSTRAINT "homepage_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_hero_locales" ADD CONSTRAINT "homepage_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_collections_small" ADD CONSTRAINT "homepage_blocks_featured_collections_small_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_collections_small" ADD CONSTRAINT "homepage_blocks_featured_collections_small_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_featured_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_collections_small" ADD CONSTRAINT "homepage_blocks_featured_collections_small_collecti_2bd8e946_fk" FOREIGN KEY ("collection_id") REFERENCES "public"."product_collections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_collections_small_locales" ADD CONSTRAINT "homepage_blocks_featured_collections_small_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_featured_collections_small"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_collections" ADD CONSTRAINT "homepage_blocks_featured_collections_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_collections" ADD CONSTRAINT "homepage_blocks_featured_collections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_collections" ADD CONSTRAINT "homepage_blocks_featured_collections_main_collectio_f225c4f8_fk" FOREIGN KEY ("main_collection_id") REFERENCES "public"."product_collections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_collections_locales" ADD CONSTRAINT "homepage_blocks_featured_collections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_featured_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_styles_items" ADD CONSTRAINT "homepage_blocks_styles_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_styles_items" ADD CONSTRAINT "homepage_blocks_styles_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_styles_items_locales" ADD CONSTRAINT "homepage_blocks_styles_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_styles_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_styles" ADD CONSTRAINT "homepage_blocks_styles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_styles_locales" ADD CONSTRAINT "homepage_blocks_styles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_products_tabs" ADD CONSTRAINT "homepage_blocks_featured_products_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_featured_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_products_tabs_locales" ADD CONSTRAINT "homepage_blocks_featured_products_tabs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_featured_products_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_products" ADD CONSTRAINT "homepage_blocks_featured_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_featured_products_locales" ADD CONSTRAINT "homepage_blocks_featured_products_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_featured_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_spaces_items" ADD CONSTRAINT "homepage_blocks_spaces_items_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_spaces_items" ADD CONSTRAINT "homepage_blocks_spaces_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_spaces_items" ADD CONSTRAINT "homepage_blocks_spaces_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_spaces_items_locales" ADD CONSTRAINT "homepage_blocks_spaces_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_spaces_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_spaces" ADD CONSTRAINT "homepage_blocks_spaces_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_spaces_locales" ADD CONSTRAINT "homepage_blocks_spaces_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_journal" ADD CONSTRAINT "homepage_blocks_journal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_journal_locales" ADD CONSTRAINT "homepage_blocks_journal_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_journal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_brand_story_facts" ADD CONSTRAINT "homepage_blocks_brand_story_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_brand_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_brand_story_facts_locales" ADD CONSTRAINT "homepage_blocks_brand_story_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_brand_story_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_brand_story" ADD CONSTRAINT "homepage_blocks_brand_story_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_brand_story" ADD CONSTRAINT "homepage_blocks_brand_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_brand_story_locales" ADD CONSTRAINT "homepage_blocks_brand_story_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_brand_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_banner" ADD CONSTRAINT "homepage_blocks_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_banner" ADD CONSTRAINT "homepage_blocks_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_banner_locales" ADD CONSTRAINT "homepage_blocks_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_cta_buttons" ADD CONSTRAINT "homepage_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_cta_buttons_locales" ADD CONSTRAINT "homepage_blocks_cta_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_cta_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_cta" ADD CONSTRAINT "homepage_blocks_cta_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_cta" ADD CONSTRAINT "homepage_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_cta_locales" ADD CONSTRAINT "homepage_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_rich_text" ADD CONSTRAINT "homepage_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_rich_text_locales" ADD CONSTRAINT "homepage_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage" ADD CONSTRAINT "homepage_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_locales" ADD CONSTRAINT "homepage_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_rels" ADD CONSTRAINT "homepage_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero_slides" ADD CONSTRAINT "_homepage_v_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero_slides" ADD CONSTRAINT "_homepage_v_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero_slides_locales" ADD CONSTRAINT "_homepage_v_blocks_hero_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero_buttons" ADD CONSTRAINT "_homepage_v_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero_buttons_locales" ADD CONSTRAINT "_homepage_v_blocks_hero_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_hero_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero" ADD CONSTRAINT "_homepage_v_blocks_hero_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero" ADD CONSTRAINT "_homepage_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_hero_locales" ADD CONSTRAINT "_homepage_v_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_collections_small" ADD CONSTRAINT "_homepage_v_blocks_featured_collections_small_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_featured_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_collections_small" ADD CONSTRAINT "_homepage_v_blocks_featured_collections_small_colle_ef7e792c_fk" FOREIGN KEY ("collection_id") REFERENCES "public"."product_collections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_collections_small" ADD CONSTRAINT "_homepage_v_blocks_featured_collections_small_image_7f86d9ae_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_collections_small_locales" ADD CONSTRAINT "_homepage_v_blocks_featured_collections_small_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_featured_collections_small"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_collections" ADD CONSTRAINT "_homepage_v_blocks_featured_collections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_collections" ADD CONSTRAINT "_homepage_v_blocks_featured_collections_main_collec_78d47a4a_fk" FOREIGN KEY ("main_collection_id") REFERENCES "public"."product_collections"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_collections" ADD CONSTRAINT "_homepage_v_blocks_featured_collections_main_image__980c4358_fk" FOREIGN KEY ("main_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_collections_locales" ADD CONSTRAINT "_homepage_v_blocks_featured_collections_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_featured_collections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_styles_items" ADD CONSTRAINT "_homepage_v_blocks_styles_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_styles_items" ADD CONSTRAINT "_homepage_v_blocks_styles_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_styles_items_locales" ADD CONSTRAINT "_homepage_v_blocks_styles_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_styles_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_styles" ADD CONSTRAINT "_homepage_v_blocks_styles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_styles_locales" ADD CONSTRAINT "_homepage_v_blocks_styles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_products_tabs" ADD CONSTRAINT "_homepage_v_blocks_featured_products_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_featured_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_products_tabs_locales" ADD CONSTRAINT "_homepage_v_blocks_featured_products_tabs_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_featured_products_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_products" ADD CONSTRAINT "_homepage_v_blocks_featured_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_featured_products_locales" ADD CONSTRAINT "_homepage_v_blocks_featured_products_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_featured_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_spaces_items" ADD CONSTRAINT "_homepage_v_blocks_spaces_items_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_spaces_items" ADD CONSTRAINT "_homepage_v_blocks_spaces_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_spaces_items" ADD CONSTRAINT "_homepage_v_blocks_spaces_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_spaces_items_locales" ADD CONSTRAINT "_homepage_v_blocks_spaces_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_spaces_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_spaces" ADD CONSTRAINT "_homepage_v_blocks_spaces_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_spaces_locales" ADD CONSTRAINT "_homepage_v_blocks_spaces_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_spaces"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_journal" ADD CONSTRAINT "_homepage_v_blocks_journal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_journal_locales" ADD CONSTRAINT "_homepage_v_blocks_journal_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_journal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_brand_story_facts" ADD CONSTRAINT "_homepage_v_blocks_brand_story_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_brand_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_brand_story_facts_locales" ADD CONSTRAINT "_homepage_v_blocks_brand_story_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_brand_story_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_brand_story" ADD CONSTRAINT "_homepage_v_blocks_brand_story_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_brand_story" ADD CONSTRAINT "_homepage_v_blocks_brand_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_brand_story_locales" ADD CONSTRAINT "_homepage_v_blocks_brand_story_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_brand_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_banner" ADD CONSTRAINT "_homepage_v_blocks_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_banner" ADD CONSTRAINT "_homepage_v_blocks_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_banner_locales" ADD CONSTRAINT "_homepage_v_blocks_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_cta_buttons" ADD CONSTRAINT "_homepage_v_blocks_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_cta_buttons_locales" ADD CONSTRAINT "_homepage_v_blocks_cta_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_cta_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_cta" ADD CONSTRAINT "_homepage_v_blocks_cta_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_cta" ADD CONSTRAINT "_homepage_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_cta_locales" ADD CONSTRAINT "_homepage_v_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_rich_text" ADD CONSTRAINT "_homepage_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_rich_text_locales" ADD CONSTRAINT "_homepage_v_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v" ADD CONSTRAINT "_homepage_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_locales" ADD CONSTRAINT "_homepage_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_rels" ADD CONSTRAINT "_homepage_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_main_nav" ADD CONSTRAINT "navigation_main_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_main_nav_locales" ADD CONSTRAINT "navigation_main_nav_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_main_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_mega_menu_items" ADD CONSTRAINT "navigation_mega_menu_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_mega_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_mega_menu_items_locales" ADD CONSTRAINT "navigation_mega_menu_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_mega_menu_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_mega_menu" ADD CONSTRAINT "navigation_mega_menu_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_mega_menu" ADD CONSTRAINT "navigation_mega_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_mega_menu_locales" ADD CONSTRAINT "navigation_mega_menu_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_mega_menu"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links_locales" ADD CONSTRAINT "footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_locales" ADD CONSTRAINT "footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_social_links" ADD CONSTRAINT "footer_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_social_links_locales" ADD CONSTRAINT "footer_social_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_social_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_locales" ADD CONSTRAINT "footer_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_specs_order_idx" ON "products_specs" USING btree ("_order");
  CREATE INDEX "products_specs_parent_id_idx" ON "products_specs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_specs_locales_locale_parent_id_unique" ON "products_specs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_specs_locales_parent_id_idx" ON "products_specs_locales" USING btree ("_parent_id");
  CREATE INDEX "products_variants_order_idx" ON "products_variants" USING btree ("_order");
  CREATE INDEX "products_variants_parent_id_idx" ON "products_variants" USING btree ("_parent_id");
  CREATE INDEX "products_variants_image_idx" ON "products_variants" USING btree ("image_id");
  CREATE UNIQUE INDEX "products_variants_locales_locale_parent_id_unique" ON "products_variants_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_variants_locales_parent_id_idx" ON "products_variants_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "products_code_idx" ON "products" USING btree ("code");
  CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");
  CREATE INDEX "products_featured_image_idx" ON "products" USING btree ("featured_image_id");
  CREATE INDEX "products_video_idx" ON "products" USING btree ("video_id");
  CREATE INDEX "products_seo_seo_image_idx" ON "products" USING btree ("seo_image_id");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "products_deleted_at_idx" ON "products" USING btree ("deleted_at");
  CREATE INDEX "products__status_idx" ON "products" USING btree ("_status");
  CREATE UNIQUE INDEX "products_locales_locale_parent_id_unique" ON "products_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "products_locales_parent_id_idx" ON "products_locales" USING btree ("_parent_id");
  CREATE INDEX "products_rels_order_idx" ON "products_rels" USING btree ("order");
  CREATE INDEX "products_rels_parent_idx" ON "products_rels" USING btree ("parent_id");
  CREATE INDEX "products_rels_path_idx" ON "products_rels" USING btree ("path");
  CREATE INDEX "products_rels_media_id_idx" ON "products_rels" USING btree ("media_id");
  CREATE INDEX "products_rels_categories_id_idx" ON "products_rels" USING btree ("categories_id");
  CREATE INDEX "products_rels_product_collections_id_idx" ON "products_rels" USING btree ("product_collections_id");
  CREATE INDEX "products_rels_products_id_idx" ON "products_rels" USING btree ("products_id");
  CREATE INDEX "_products_v_version_specs_order_idx" ON "_products_v_version_specs" USING btree ("_order");
  CREATE INDEX "_products_v_version_specs_parent_id_idx" ON "_products_v_version_specs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_products_v_version_specs_locales_locale_parent_id_unique" ON "_products_v_version_specs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_products_v_version_specs_locales_parent_id_idx" ON "_products_v_version_specs_locales" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_variants_order_idx" ON "_products_v_version_variants" USING btree ("_order");
  CREATE INDEX "_products_v_version_variants_parent_id_idx" ON "_products_v_version_variants" USING btree ("_parent_id");
  CREATE INDEX "_products_v_version_variants_image_idx" ON "_products_v_version_variants" USING btree ("image_id");
  CREATE UNIQUE INDEX "_products_v_version_variants_locales_locale_parent_id_unique" ON "_products_v_version_variants_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_products_v_version_variants_locales_parent_id_idx" ON "_products_v_version_variants_locales" USING btree ("_parent_id");
  CREATE INDEX "_products_v_parent_idx" ON "_products_v" USING btree ("parent_id");
  CREATE INDEX "_products_v_version_version_code_idx" ON "_products_v" USING btree ("version_code");
  CREATE INDEX "_products_v_version_version_slug_idx" ON "_products_v" USING btree ("version_slug");
  CREATE INDEX "_products_v_version_version_featured_image_idx" ON "_products_v" USING btree ("version_featured_image_id");
  CREATE INDEX "_products_v_version_version_video_idx" ON "_products_v" USING btree ("version_video_id");
  CREATE INDEX "_products_v_version_seo_version_seo_image_idx" ON "_products_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_products_v_version_version_updated_at_idx" ON "_products_v" USING btree ("version_updated_at");
  CREATE INDEX "_products_v_version_version_created_at_idx" ON "_products_v" USING btree ("version_created_at");
  CREATE INDEX "_products_v_version_version_deleted_at_idx" ON "_products_v" USING btree ("version_deleted_at");
  CREATE INDEX "_products_v_version_version__status_idx" ON "_products_v" USING btree ("version__status");
  CREATE INDEX "_products_v_created_at_idx" ON "_products_v" USING btree ("created_at");
  CREATE INDEX "_products_v_updated_at_idx" ON "_products_v" USING btree ("updated_at");
  CREATE INDEX "_products_v_snapshot_idx" ON "_products_v" USING btree ("snapshot");
  CREATE INDEX "_products_v_published_locale_idx" ON "_products_v" USING btree ("published_locale");
  CREATE INDEX "_products_v_latest_idx" ON "_products_v" USING btree ("latest");
  CREATE INDEX "_products_v_autosave_idx" ON "_products_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_products_v_locales_locale_parent_id_unique" ON "_products_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_products_v_locales_parent_id_idx" ON "_products_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_products_v_rels_order_idx" ON "_products_v_rels" USING btree ("order");
  CREATE INDEX "_products_v_rels_parent_idx" ON "_products_v_rels" USING btree ("parent_id");
  CREATE INDEX "_products_v_rels_path_idx" ON "_products_v_rels" USING btree ("path");
  CREATE INDEX "_products_v_rels_media_id_idx" ON "_products_v_rels" USING btree ("media_id");
  CREATE INDEX "_products_v_rels_categories_id_idx" ON "_products_v_rels" USING btree ("categories_id");
  CREATE INDEX "_products_v_rels_product_collections_id_idx" ON "_products_v_rels" USING btree ("product_collections_id");
  CREATE INDEX "_products_v_rels_products_id_idx" ON "_products_v_rels" USING btree ("products_id");
  CREATE INDEX "product_imports_row_errors_order_idx" ON "product_imports_row_errors" USING btree ("_order");
  CREATE INDEX "product_imports_row_errors_parent_id_idx" ON "product_imports_row_errors" USING btree ("_parent_id");
  CREATE INDEX "product_imports_imported_by_idx" ON "product_imports" USING btree ("imported_by_id");
  CREATE INDEX "product_imports_updated_at_idx" ON "product_imports" USING btree ("updated_at");
  CREATE INDEX "product_imports_created_at_idx" ON "product_imports" USING btree ("created_at");
  CREATE UNIQUE INDEX "product_imports_filename_idx" ON "product_imports" USING btree ("filename");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_parent_idx" ON "categories" USING btree ("parent_id");
  CREATE INDEX "categories_image_idx" ON "categories" USING btree ("image_id");
  CREATE INDEX "categories_seo_seo_image_idx" ON "categories" USING btree ("seo_image_id");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "categories_locales_locale_parent_id_unique" ON "categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "categories_locales_parent_id_idx" ON "categories_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "product_collections_slug_idx" ON "product_collections" USING btree ("slug");
  CREATE INDEX "product_collections_cover_image_idx" ON "product_collections" USING btree ("cover_image_id");
  CREATE INDEX "product_collections_seo_seo_image_idx" ON "product_collections" USING btree ("seo_image_id");
  CREATE INDEX "product_collections_updated_at_idx" ON "product_collections" USING btree ("updated_at");
  CREATE INDEX "product_collections_created_at_idx" ON "product_collections" USING btree ("created_at");
  CREATE INDEX "product_collections_deleted_at_idx" ON "product_collections" USING btree ("deleted_at");
  CREATE INDEX "product_collections__status_idx" ON "product_collections" USING btree ("_status");
  CREATE UNIQUE INDEX "product_collections_locales_locale_parent_id_unique" ON "product_collections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "product_collections_locales_parent_id_idx" ON "product_collections_locales" USING btree ("_parent_id");
  CREATE INDEX "product_collections_rels_order_idx" ON "product_collections_rels" USING btree ("order");
  CREATE INDEX "product_collections_rels_parent_idx" ON "product_collections_rels" USING btree ("parent_id");
  CREATE INDEX "product_collections_rels_path_idx" ON "product_collections_rels" USING btree ("path");
  CREATE INDEX "product_collections_rels_products_id_idx" ON "product_collections_rels" USING btree ("products_id");
  CREATE INDEX "_product_collections_v_parent_idx" ON "_product_collections_v" USING btree ("parent_id");
  CREATE INDEX "_product_collections_v_version_version_slug_idx" ON "_product_collections_v" USING btree ("version_slug");
  CREATE INDEX "_product_collections_v_version_version_cover_image_idx" ON "_product_collections_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_product_collections_v_version_seo_version_seo_image_idx" ON "_product_collections_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_product_collections_v_version_version_updated_at_idx" ON "_product_collections_v" USING btree ("version_updated_at");
  CREATE INDEX "_product_collections_v_version_version_created_at_idx" ON "_product_collections_v" USING btree ("version_created_at");
  CREATE INDEX "_product_collections_v_version_version_deleted_at_idx" ON "_product_collections_v" USING btree ("version_deleted_at");
  CREATE INDEX "_product_collections_v_version_version__status_idx" ON "_product_collections_v" USING btree ("version__status");
  CREATE INDEX "_product_collections_v_created_at_idx" ON "_product_collections_v" USING btree ("created_at");
  CREATE INDEX "_product_collections_v_updated_at_idx" ON "_product_collections_v" USING btree ("updated_at");
  CREATE INDEX "_product_collections_v_snapshot_idx" ON "_product_collections_v" USING btree ("snapshot");
  CREATE INDEX "_product_collections_v_published_locale_idx" ON "_product_collections_v" USING btree ("published_locale");
  CREATE INDEX "_product_collections_v_latest_idx" ON "_product_collections_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_product_collections_v_locales_locale_parent_id_unique" ON "_product_collections_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_product_collections_v_locales_parent_id_idx" ON "_product_collections_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_product_collections_v_rels_order_idx" ON "_product_collections_v_rels" USING btree ("order");
  CREATE INDEX "_product_collections_v_rels_parent_idx" ON "_product_collections_v_rels" USING btree ("parent_id");
  CREATE INDEX "_product_collections_v_rels_path_idx" ON "_product_collections_v_rels" USING btree ("path");
  CREATE INDEX "_product_collections_v_rels_products_id_idx" ON "_product_collections_v_rels" USING btree ("products_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_rich_text_locales_locale_parent_id_unique" ON "pages_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_rich_text_locales_parent_id_idx" ON "pages_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_slides_order_idx" ON "pages_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_slides_parent_id_idx" ON "pages_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_slides_image_idx" ON "pages_blocks_hero_slides" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_slides_locales_locale_parent_id_unique" ON "pages_blocks_hero_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_slides_locales_parent_id_idx" ON "pages_blocks_hero_slides_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_buttons_order_idx" ON "pages_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_buttons_parent_id_idx" ON "pages_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_buttons_locales_locale_parent_id_unique" ON "pages_blocks_hero_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_buttons_locales_parent_id_idx" ON "pages_blocks_hero_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_background_image_idx" ON "pages_blocks_hero" USING btree ("background_image_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_locales_locale_parent_id_unique" ON "pages_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_locales_parent_id_idx" ON "pages_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_banner_order_idx" ON "pages_blocks_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_banner_parent_id_idx" ON "pages_blocks_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_banner_path_idx" ON "pages_blocks_banner" USING btree ("_path");
  CREATE INDEX "pages_blocks_banner_image_idx" ON "pages_blocks_banner" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_banner_locales_locale_parent_id_unique" ON "pages_blocks_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_banner_locales_parent_id_idx" ON "pages_blocks_banner_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_collections_small_order_idx" ON "pages_blocks_featured_collections_small" USING btree ("_order");
  CREATE INDEX "pages_blocks_featured_collections_small_parent_id_idx" ON "pages_blocks_featured_collections_small" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_collections_small_collection_idx" ON "pages_blocks_featured_collections_small" USING btree ("collection_id");
  CREATE INDEX "pages_blocks_featured_collections_small_image_idx" ON "pages_blocks_featured_collections_small" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_featured_collections_small_locales_locale_paren" ON "pages_blocks_featured_collections_small_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_featured_collections_small_locales_parent_i_idx" ON "pages_blocks_featured_collections_small_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_collections_order_idx" ON "pages_blocks_featured_collections" USING btree ("_order");
  CREATE INDEX "pages_blocks_featured_collections_parent_id_idx" ON "pages_blocks_featured_collections" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_collections_path_idx" ON "pages_blocks_featured_collections" USING btree ("_path");
  CREATE INDEX "pages_blocks_featured_collections_main_main_collection_idx" ON "pages_blocks_featured_collections" USING btree ("main_collection_id");
  CREATE INDEX "pages_blocks_featured_collections_main_main_image_idx" ON "pages_blocks_featured_collections" USING btree ("main_image_id");
  CREATE UNIQUE INDEX "pages_blocks_featured_collections_locales_locale_parent_id_u" ON "pages_blocks_featured_collections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_featured_collections_locales_parent_id_idx" ON "pages_blocks_featured_collections_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_styles_items_order_idx" ON "pages_blocks_styles_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_styles_items_parent_id_idx" ON "pages_blocks_styles_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_styles_items_image_idx" ON "pages_blocks_styles_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_styles_items_locales_locale_parent_id_unique" ON "pages_blocks_styles_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_styles_items_locales_parent_id_idx" ON "pages_blocks_styles_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_styles_order_idx" ON "pages_blocks_styles" USING btree ("_order");
  CREATE INDEX "pages_blocks_styles_parent_id_idx" ON "pages_blocks_styles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_styles_path_idx" ON "pages_blocks_styles" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_styles_locales_locale_parent_id_unique" ON "pages_blocks_styles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_styles_locales_parent_id_idx" ON "pages_blocks_styles_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_spaces_items_order_idx" ON "pages_blocks_spaces_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_spaces_items_parent_id_idx" ON "pages_blocks_spaces_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_spaces_items_category_idx" ON "pages_blocks_spaces_items" USING btree ("category_id");
  CREATE INDEX "pages_blocks_spaces_items_image_idx" ON "pages_blocks_spaces_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_spaces_items_locales_locale_parent_id_unique" ON "pages_blocks_spaces_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_spaces_items_locales_parent_id_idx" ON "pages_blocks_spaces_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_spaces_order_idx" ON "pages_blocks_spaces" USING btree ("_order");
  CREATE INDEX "pages_blocks_spaces_parent_id_idx" ON "pages_blocks_spaces" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_spaces_path_idx" ON "pages_blocks_spaces" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_spaces_locales_locale_parent_id_unique" ON "pages_blocks_spaces_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_spaces_locales_parent_id_idx" ON "pages_blocks_spaces_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_products_tabs_order_idx" ON "pages_blocks_featured_products_tabs" USING btree ("_order");
  CREATE INDEX "pages_blocks_featured_products_tabs_parent_id_idx" ON "pages_blocks_featured_products_tabs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_featured_products_tabs_locales_locale_parent_id" ON "pages_blocks_featured_products_tabs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_featured_products_tabs_locales_parent_id_idx" ON "pages_blocks_featured_products_tabs_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_products_order_idx" ON "pages_blocks_featured_products" USING btree ("_order");
  CREATE INDEX "pages_blocks_featured_products_parent_id_idx" ON "pages_blocks_featured_products" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_products_path_idx" ON "pages_blocks_featured_products" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_featured_products_locales_locale_parent_id_uniq" ON "pages_blocks_featured_products_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_featured_products_locales_parent_id_idx" ON "pages_blocks_featured_products_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_journal_order_idx" ON "pages_blocks_journal" USING btree ("_order");
  CREATE INDEX "pages_blocks_journal_parent_id_idx" ON "pages_blocks_journal" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_journal_path_idx" ON "pages_blocks_journal" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_journal_locales_locale_parent_id_unique" ON "pages_blocks_journal_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_journal_locales_parent_id_idx" ON "pages_blocks_journal_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_brand_story_facts_order_idx" ON "pages_blocks_brand_story_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_brand_story_facts_parent_id_idx" ON "pages_blocks_brand_story_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_brand_story_facts_locales_locale_parent_id_uniq" ON "pages_blocks_brand_story_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_brand_story_facts_locales_parent_id_idx" ON "pages_blocks_brand_story_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_brand_story_order_idx" ON "pages_blocks_brand_story" USING btree ("_order");
  CREATE INDEX "pages_blocks_brand_story_parent_id_idx" ON "pages_blocks_brand_story" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_brand_story_path_idx" ON "pages_blocks_brand_story" USING btree ("_path");
  CREATE INDEX "pages_blocks_brand_story_image_idx" ON "pages_blocks_brand_story" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_brand_story_locales_locale_parent_id_unique" ON "pages_blocks_brand_story_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_brand_story_locales_parent_id_idx" ON "pages_blocks_brand_story_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_buttons_order_idx" ON "pages_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_buttons_parent_id_idx" ON "pages_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_cta_buttons_locales_locale_parent_id_unique" ON "pages_blocks_cta_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cta_buttons_locales_parent_id_idx" ON "pages_blocks_cta_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_background_image_idx" ON "pages_blocks_cta" USING btree ("background_image_id");
  CREATE UNIQUE INDEX "pages_blocks_cta_locales_locale_parent_id_unique" ON "pages_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cta_locales_parent_id_idx" ON "pages_blocks_cta_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_seo_seo_image_idx" ON "pages" USING btree ("seo_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages_deleted_at_idx" ON "pages" USING btree ("deleted_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_products_id_idx" ON "pages_rels" USING btree ("products_id");
  CREATE INDEX "pages_rels_posts_id_idx" ON "pages_rels" USING btree ("posts_id");
  CREATE INDEX "_pages_v_blocks_rich_text_order_idx" ON "_pages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_parent_id_idx" ON "_pages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_path_idx" ON "_pages_v_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_rich_text_locales_locale_parent_id_unique" ON "_pages_v_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_locales_parent_id_idx" ON "_pages_v_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_slides_order_idx" ON "_pages_v_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_slides_parent_id_idx" ON "_pages_v_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_slides_image_idx" ON "_pages_v_blocks_hero_slides" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_slides_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_slides_locales_parent_id_idx" ON "_pages_v_blocks_hero_slides_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_buttons_order_idx" ON "_pages_v_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_buttons_parent_id_idx" ON "_pages_v_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_buttons_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_buttons_locales_parent_id_idx" ON "_pages_v_blocks_hero_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_background_image_idx" ON "_pages_v_blocks_hero" USING btree ("background_image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_locales_parent_id_idx" ON "_pages_v_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_banner_order_idx" ON "_pages_v_blocks_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_banner_parent_id_idx" ON "_pages_v_blocks_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_banner_path_idx" ON "_pages_v_blocks_banner" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_banner_image_idx" ON "_pages_v_blocks_banner" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_banner_locales_locale_parent_id_unique" ON "_pages_v_blocks_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_banner_locales_parent_id_idx" ON "_pages_v_blocks_banner_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_collections_small_order_idx" ON "_pages_v_blocks_featured_collections_small" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_featured_collections_small_parent_id_idx" ON "_pages_v_blocks_featured_collections_small" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_collections_small_collection_idx" ON "_pages_v_blocks_featured_collections_small" USING btree ("collection_id");
  CREATE INDEX "_pages_v_blocks_featured_collections_small_image_idx" ON "_pages_v_blocks_featured_collections_small" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_featured_collections_small_locales_locale_pa" ON "_pages_v_blocks_featured_collections_small_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_collections_small_locales_paren_idx" ON "_pages_v_blocks_featured_collections_small_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_collections_order_idx" ON "_pages_v_blocks_featured_collections" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_featured_collections_parent_id_idx" ON "_pages_v_blocks_featured_collections" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_collections_path_idx" ON "_pages_v_blocks_featured_collections" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_featured_collections_main_main_collectio_idx" ON "_pages_v_blocks_featured_collections" USING btree ("main_collection_id");
  CREATE INDEX "_pages_v_blocks_featured_collections_main_main_image_idx" ON "_pages_v_blocks_featured_collections" USING btree ("main_image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_featured_collections_locales_locale_parent_i" ON "_pages_v_blocks_featured_collections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_collections_locales_parent_id_idx" ON "_pages_v_blocks_featured_collections_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_styles_items_order_idx" ON "_pages_v_blocks_styles_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_styles_items_parent_id_idx" ON "_pages_v_blocks_styles_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_styles_items_image_idx" ON "_pages_v_blocks_styles_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_styles_items_locales_locale_parent_id_unique" ON "_pages_v_blocks_styles_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_styles_items_locales_parent_id_idx" ON "_pages_v_blocks_styles_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_styles_order_idx" ON "_pages_v_blocks_styles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_styles_parent_id_idx" ON "_pages_v_blocks_styles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_styles_path_idx" ON "_pages_v_blocks_styles" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_styles_locales_locale_parent_id_unique" ON "_pages_v_blocks_styles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_styles_locales_parent_id_idx" ON "_pages_v_blocks_styles_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_spaces_items_order_idx" ON "_pages_v_blocks_spaces_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_spaces_items_parent_id_idx" ON "_pages_v_blocks_spaces_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_spaces_items_category_idx" ON "_pages_v_blocks_spaces_items" USING btree ("category_id");
  CREATE INDEX "_pages_v_blocks_spaces_items_image_idx" ON "_pages_v_blocks_spaces_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_spaces_items_locales_locale_parent_id_unique" ON "_pages_v_blocks_spaces_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_spaces_items_locales_parent_id_idx" ON "_pages_v_blocks_spaces_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_spaces_order_idx" ON "_pages_v_blocks_spaces" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_spaces_parent_id_idx" ON "_pages_v_blocks_spaces" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_spaces_path_idx" ON "_pages_v_blocks_spaces" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_spaces_locales_locale_parent_id_unique" ON "_pages_v_blocks_spaces_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_spaces_locales_parent_id_idx" ON "_pages_v_blocks_spaces_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_products_tabs_order_idx" ON "_pages_v_blocks_featured_products_tabs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_featured_products_tabs_parent_id_idx" ON "_pages_v_blocks_featured_products_tabs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_featured_products_tabs_locales_locale_parent" ON "_pages_v_blocks_featured_products_tabs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_products_tabs_locales_parent_id_idx" ON "_pages_v_blocks_featured_products_tabs_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_products_order_idx" ON "_pages_v_blocks_featured_products" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_featured_products_parent_id_idx" ON "_pages_v_blocks_featured_products" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_products_path_idx" ON "_pages_v_blocks_featured_products" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_featured_products_locales_locale_parent_id_u" ON "_pages_v_blocks_featured_products_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_products_locales_parent_id_idx" ON "_pages_v_blocks_featured_products_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_journal_order_idx" ON "_pages_v_blocks_journal" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_journal_parent_id_idx" ON "_pages_v_blocks_journal" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_journal_path_idx" ON "_pages_v_blocks_journal" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_journal_locales_locale_parent_id_unique" ON "_pages_v_blocks_journal_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_journal_locales_parent_id_idx" ON "_pages_v_blocks_journal_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_brand_story_facts_order_idx" ON "_pages_v_blocks_brand_story_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_brand_story_facts_parent_id_idx" ON "_pages_v_blocks_brand_story_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_brand_story_facts_locales_locale_parent_id_u" ON "_pages_v_blocks_brand_story_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_brand_story_facts_locales_parent_id_idx" ON "_pages_v_blocks_brand_story_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_brand_story_order_idx" ON "_pages_v_blocks_brand_story" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_brand_story_parent_id_idx" ON "_pages_v_blocks_brand_story" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_brand_story_path_idx" ON "_pages_v_blocks_brand_story" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_brand_story_image_idx" ON "_pages_v_blocks_brand_story" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_brand_story_locales_locale_parent_id_unique" ON "_pages_v_blocks_brand_story_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_brand_story_locales_parent_id_idx" ON "_pages_v_blocks_brand_story_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_buttons_order_idx" ON "_pages_v_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_buttons_parent_id_idx" ON "_pages_v_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_cta_buttons_locales_locale_parent_id_unique" ON "_pages_v_blocks_cta_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_buttons_locales_parent_id_idx" ON "_pages_v_blocks_cta_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "_pages_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_background_image_idx" ON "_pages_v_blocks_cta" USING btree ("background_image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_cta_locales_locale_parent_id_unique" ON "_pages_v_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_locales_parent_id_idx" ON "_pages_v_blocks_cta_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_seo_version_seo_image_idx" ON "_pages_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version_deleted_at_idx" ON "_pages_v" USING btree ("version_deleted_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_products_id_idx" ON "_pages_v_rels" USING btree ("products_id");
  CREATE INDEX "_pages_v_rels_posts_id_idx" ON "_pages_v_rels" USING btree ("posts_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_cover_image_idx" ON "posts" USING btree ("cover_image_id");
  CREATE INDEX "posts_author_idx" ON "posts" USING btree ("author_id");
  CREATE INDEX "posts_published_at_idx" ON "posts" USING btree ("published_at");
  CREATE INDEX "posts_seo_seo_image_idx" ON "posts" USING btree ("seo_image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts_deleted_at_idx" ON "posts" USING btree ("deleted_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_products_id_idx" ON "posts_rels" USING btree ("products_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_cover_image_idx" ON "_posts_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_posts_v_version_version_author_idx" ON "_posts_v" USING btree ("version_author_id");
  CREATE INDEX "_posts_v_version_version_published_at_idx" ON "_posts_v" USING btree ("version_published_at");
  CREATE INDEX "_posts_v_version_seo_version_seo_image_idx" ON "_posts_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version_deleted_at_idx" ON "_posts_v" USING btree ("version_deleted_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_products_id_idx" ON "_posts_v_rels" USING btree ("products_id");
  CREATE INDEX "leads_notes_order_idx" ON "leads_notes" USING btree ("_order");
  CREATE INDEX "leads_notes_parent_id_idx" ON "leads_notes" USING btree ("_parent_id");
  CREATE INDEX "leads_notes_author_idx" ON "leads_notes" USING btree ("author_id");
  CREATE INDEX "leads_status_history_order_idx" ON "leads_status_history" USING btree ("_order");
  CREATE INDEX "leads_status_history_parent_id_idx" ON "leads_status_history" USING btree ("_parent_id");
  CREATE INDEX "leads_status_history_by_idx" ON "leads_status_history" USING btree ("by_id");
  CREATE INDEX "leads_product_idx" ON "leads" USING btree ("product_id");
  CREATE INDEX "leads_assigned_to_idx" ON "leads" USING btree ("assigned_to_id");
  CREATE INDEX "leads_updated_at_idx" ON "leads" USING btree ("updated_at");
  CREATE INDEX "leads_created_at_idx" ON "leads" USING btree ("created_at");
  CREATE INDEX "appointments_lead_idx" ON "appointments" USING btree ("lead_id");
  CREATE INDEX "appointments_product_idx" ON "appointments" USING btree ("product_id");
  CREATE INDEX "appointments_assigned_to_idx" ON "appointments" USING btree ("assigned_to_id");
  CREATE INDEX "appointments_updated_at_idx" ON "appointments" USING btree ("updated_at");
  CREATE INDEX "appointments_created_at_idx" ON "appointments" USING btree ("created_at");
  CREATE INDEX "orders_items_order_idx" ON "orders_items" USING btree ("_order");
  CREATE INDEX "orders_items_parent_id_idx" ON "orders_items" USING btree ("_parent_id");
  CREATE INDEX "orders_items_product_idx" ON "orders_items" USING btree ("product_id");
  CREATE UNIQUE INDEX "orders_order_number_idx" ON "orders" USING btree ("order_number");
  CREATE INDEX "orders_lead_idx" ON "orders" USING btree ("lead_id");
  CREATE INDEX "orders_transfer_proof_idx" ON "orders" USING btree ("transfer_proof_id");
  CREATE INDEX "orders_payment_confirmed_by_idx" ON "orders" USING btree ("payment_confirmed_by_id");
  CREATE INDEX "orders_assigned_to_idx" ON "orders" USING btree ("assigned_to_id");
  CREATE INDEX "orders_updated_at_idx" ON "orders" USING btree ("updated_at");
  CREATE INDEX "orders_created_at_idx" ON "orders" USING btree ("created_at");
  CREATE INDEX "users_roles_order_idx" ON "users_roles" USING btree ("order");
  CREATE INDEX "users_roles_parent_idx" ON "users_roles" USING btree ("parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "audit_logs_entity_idx" ON "audit_logs" USING btree ("entity");
  CREATE INDEX "audit_logs_doc_id_idx" ON "audit_logs" USING btree ("doc_id");
  CREATE INDEX "audit_logs_user_idx" ON "audit_logs" USING btree ("user_id");
  CREATE INDEX "audit_logs_updated_at_idx" ON "audit_logs" USING btree ("updated_at");
  CREATE INDEX "audit_logs_created_at_idx" ON "audit_logs" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_product_imports_id_idx" ON "payload_locked_documents_rels" USING btree ("product_imports_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_product_collections_id_idx" ON "payload_locked_documents_rels" USING btree ("product_collections_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_leads_id_idx" ON "payload_locked_documents_rels" USING btree ("leads_id");
  CREATE INDEX "payload_locked_documents_rels_appointments_id_idx" ON "payload_locked_documents_rels" USING btree ("appointments_id");
  CREATE INDEX "payload_locked_documents_rels_orders_id_idx" ON "payload_locked_documents_rels" USING btree ("orders_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_audit_logs_id_idx" ON "payload_locked_documents_rels" USING btree ("audit_logs_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_settings_opening_hours_order_idx" ON "site_settings_opening_hours" USING btree ("_order");
  CREATE INDEX "site_settings_opening_hours_parent_id_idx" ON "site_settings_opening_hours" USING btree ("_parent_id");
  CREATE INDEX "site_settings_notification_emails_order_idx" ON "site_settings_notification_emails" USING btree ("_order");
  CREATE INDEX "site_settings_notification_emails_parent_id_idx" ON "site_settings_notification_emails" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_slides_order_idx" ON "homepage_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "homepage_blocks_hero_slides_parent_id_idx" ON "homepage_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_slides_image_idx" ON "homepage_blocks_hero_slides" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_blocks_hero_slides_locales_locale_parent_id_unique" ON "homepage_blocks_hero_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_hero_slides_locales_parent_id_idx" ON "homepage_blocks_hero_slides_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_buttons_order_idx" ON "homepage_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "homepage_blocks_hero_buttons_parent_id_idx" ON "homepage_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_hero_buttons_locales_locale_parent_id_unique" ON "homepage_blocks_hero_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_hero_buttons_locales_parent_id_idx" ON "homepage_blocks_hero_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_order_idx" ON "homepage_blocks_hero" USING btree ("_order");
  CREATE INDEX "homepage_blocks_hero_parent_id_idx" ON "homepage_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_hero_path_idx" ON "homepage_blocks_hero" USING btree ("_path");
  CREATE INDEX "homepage_blocks_hero_background_image_idx" ON "homepage_blocks_hero" USING btree ("background_image_id");
  CREATE UNIQUE INDEX "homepage_blocks_hero_locales_locale_parent_id_unique" ON "homepage_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_hero_locales_parent_id_idx" ON "homepage_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_featured_collections_small_order_idx" ON "homepage_blocks_featured_collections_small" USING btree ("_order");
  CREATE INDEX "homepage_blocks_featured_collections_small_parent_id_idx" ON "homepage_blocks_featured_collections_small" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_featured_collections_small_collection_idx" ON "homepage_blocks_featured_collections_small" USING btree ("collection_id");
  CREATE INDEX "homepage_blocks_featured_collections_small_image_idx" ON "homepage_blocks_featured_collections_small" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_blocks_featured_collections_small_locales_locale_pa" ON "homepage_blocks_featured_collections_small_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_featured_collections_small_locales_paren_idx" ON "homepage_blocks_featured_collections_small_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_featured_collections_order_idx" ON "homepage_blocks_featured_collections" USING btree ("_order");
  CREATE INDEX "homepage_blocks_featured_collections_parent_id_idx" ON "homepage_blocks_featured_collections" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_featured_collections_path_idx" ON "homepage_blocks_featured_collections" USING btree ("_path");
  CREATE INDEX "homepage_blocks_featured_collections_main_main_collectio_idx" ON "homepage_blocks_featured_collections" USING btree ("main_collection_id");
  CREATE INDEX "homepage_blocks_featured_collections_main_main_image_idx" ON "homepage_blocks_featured_collections" USING btree ("main_image_id");
  CREATE UNIQUE INDEX "homepage_blocks_featured_collections_locales_locale_parent_i" ON "homepage_blocks_featured_collections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_featured_collections_locales_parent_id_idx" ON "homepage_blocks_featured_collections_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_styles_items_order_idx" ON "homepage_blocks_styles_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_styles_items_parent_id_idx" ON "homepage_blocks_styles_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_styles_items_image_idx" ON "homepage_blocks_styles_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_blocks_styles_items_locales_locale_parent_id_unique" ON "homepage_blocks_styles_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_styles_items_locales_parent_id_idx" ON "homepage_blocks_styles_items_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_styles_order_idx" ON "homepage_blocks_styles" USING btree ("_order");
  CREATE INDEX "homepage_blocks_styles_parent_id_idx" ON "homepage_blocks_styles" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_styles_path_idx" ON "homepage_blocks_styles" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_styles_locales_locale_parent_id_unique" ON "homepage_blocks_styles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_styles_locales_parent_id_idx" ON "homepage_blocks_styles_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_featured_products_tabs_order_idx" ON "homepage_blocks_featured_products_tabs" USING btree ("_order");
  CREATE INDEX "homepage_blocks_featured_products_tabs_parent_id_idx" ON "homepage_blocks_featured_products_tabs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_featured_products_tabs_locales_locale_parent" ON "homepage_blocks_featured_products_tabs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_featured_products_tabs_locales_parent_id_idx" ON "homepage_blocks_featured_products_tabs_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_featured_products_order_idx" ON "homepage_blocks_featured_products" USING btree ("_order");
  CREATE INDEX "homepage_blocks_featured_products_parent_id_idx" ON "homepage_blocks_featured_products" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_featured_products_path_idx" ON "homepage_blocks_featured_products" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_featured_products_locales_locale_parent_id_u" ON "homepage_blocks_featured_products_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_featured_products_locales_parent_id_idx" ON "homepage_blocks_featured_products_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_spaces_items_order_idx" ON "homepage_blocks_spaces_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_spaces_items_parent_id_idx" ON "homepage_blocks_spaces_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_spaces_items_category_idx" ON "homepage_blocks_spaces_items" USING btree ("category_id");
  CREATE INDEX "homepage_blocks_spaces_items_image_idx" ON "homepage_blocks_spaces_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_blocks_spaces_items_locales_locale_parent_id_unique" ON "homepage_blocks_spaces_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_spaces_items_locales_parent_id_idx" ON "homepage_blocks_spaces_items_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_spaces_order_idx" ON "homepage_blocks_spaces" USING btree ("_order");
  CREATE INDEX "homepage_blocks_spaces_parent_id_idx" ON "homepage_blocks_spaces" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_spaces_path_idx" ON "homepage_blocks_spaces" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_spaces_locales_locale_parent_id_unique" ON "homepage_blocks_spaces_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_spaces_locales_parent_id_idx" ON "homepage_blocks_spaces_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_journal_order_idx" ON "homepage_blocks_journal" USING btree ("_order");
  CREATE INDEX "homepage_blocks_journal_parent_id_idx" ON "homepage_blocks_journal" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_journal_path_idx" ON "homepage_blocks_journal" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_journal_locales_locale_parent_id_unique" ON "homepage_blocks_journal_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_journal_locales_parent_id_idx" ON "homepage_blocks_journal_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_brand_story_facts_order_idx" ON "homepage_blocks_brand_story_facts" USING btree ("_order");
  CREATE INDEX "homepage_blocks_brand_story_facts_parent_id_idx" ON "homepage_blocks_brand_story_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_brand_story_facts_locales_locale_parent_id_u" ON "homepage_blocks_brand_story_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_brand_story_facts_locales_parent_id_idx" ON "homepage_blocks_brand_story_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_brand_story_order_idx" ON "homepage_blocks_brand_story" USING btree ("_order");
  CREATE INDEX "homepage_blocks_brand_story_parent_id_idx" ON "homepage_blocks_brand_story" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_brand_story_path_idx" ON "homepage_blocks_brand_story" USING btree ("_path");
  CREATE INDEX "homepage_blocks_brand_story_image_idx" ON "homepage_blocks_brand_story" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_blocks_brand_story_locales_locale_parent_id_unique" ON "homepage_blocks_brand_story_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_brand_story_locales_parent_id_idx" ON "homepage_blocks_brand_story_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_banner_order_idx" ON "homepage_blocks_banner" USING btree ("_order");
  CREATE INDEX "homepage_blocks_banner_parent_id_idx" ON "homepage_blocks_banner" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_banner_path_idx" ON "homepage_blocks_banner" USING btree ("_path");
  CREATE INDEX "homepage_blocks_banner_image_idx" ON "homepage_blocks_banner" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_blocks_banner_locales_locale_parent_id_unique" ON "homepage_blocks_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_banner_locales_parent_id_idx" ON "homepage_blocks_banner_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_cta_buttons_order_idx" ON "homepage_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "homepage_blocks_cta_buttons_parent_id_idx" ON "homepage_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_cta_buttons_locales_locale_parent_id_unique" ON "homepage_blocks_cta_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_cta_buttons_locales_parent_id_idx" ON "homepage_blocks_cta_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_cta_order_idx" ON "homepage_blocks_cta" USING btree ("_order");
  CREATE INDEX "homepage_blocks_cta_parent_id_idx" ON "homepage_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_cta_path_idx" ON "homepage_blocks_cta" USING btree ("_path");
  CREATE INDEX "homepage_blocks_cta_background_image_idx" ON "homepage_blocks_cta" USING btree ("background_image_id");
  CREATE UNIQUE INDEX "homepage_blocks_cta_locales_locale_parent_id_unique" ON "homepage_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_cta_locales_parent_id_idx" ON "homepage_blocks_cta_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_rich_text_order_idx" ON "homepage_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "homepage_blocks_rich_text_parent_id_idx" ON "homepage_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_rich_text_path_idx" ON "homepage_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_rich_text_locales_locale_parent_id_unique" ON "homepage_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_rich_text_locales_parent_id_idx" ON "homepage_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_seo_seo_image_idx" ON "homepage" USING btree ("seo_image_id");
  CREATE INDEX "homepage__status_idx" ON "homepage" USING btree ("_status");
  CREATE UNIQUE INDEX "homepage_locales_locale_parent_id_unique" ON "homepage_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_locales_parent_id_idx" ON "homepage_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_rels_order_idx" ON "homepage_rels" USING btree ("order");
  CREATE INDEX "homepage_rels_parent_idx" ON "homepage_rels" USING btree ("parent_id");
  CREATE INDEX "homepage_rels_path_idx" ON "homepage_rels" USING btree ("path");
  CREATE INDEX "homepage_rels_products_id_idx" ON "homepage_rels" USING btree ("products_id");
  CREATE INDEX "homepage_rels_posts_id_idx" ON "homepage_rels" USING btree ("posts_id");
  CREATE INDEX "_homepage_v_blocks_hero_slides_order_idx" ON "_homepage_v_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_hero_slides_parent_id_idx" ON "_homepage_v_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_hero_slides_image_idx" ON "_homepage_v_blocks_hero_slides" USING btree ("image_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_hero_slides_locales_locale_parent_id_uniq" ON "_homepage_v_blocks_hero_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_hero_slides_locales_parent_id_idx" ON "_homepage_v_blocks_hero_slides_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_hero_buttons_order_idx" ON "_homepage_v_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_hero_buttons_parent_id_idx" ON "_homepage_v_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_hero_buttons_locales_locale_parent_id_uni" ON "_homepage_v_blocks_hero_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_hero_buttons_locales_parent_id_idx" ON "_homepage_v_blocks_hero_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_hero_order_idx" ON "_homepage_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_hero_parent_id_idx" ON "_homepage_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_hero_path_idx" ON "_homepage_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_hero_background_image_idx" ON "_homepage_v_blocks_hero" USING btree ("background_image_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_hero_locales_locale_parent_id_unique" ON "_homepage_v_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_hero_locales_parent_id_idx" ON "_homepage_v_blocks_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_featured_collections_small_order_idx" ON "_homepage_v_blocks_featured_collections_small" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_featured_collections_small_parent_id_idx" ON "_homepage_v_blocks_featured_collections_small" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_featured_collections_small_collection_idx" ON "_homepage_v_blocks_featured_collections_small" USING btree ("collection_id");
  CREATE INDEX "_homepage_v_blocks_featured_collections_small_image_idx" ON "_homepage_v_blocks_featured_collections_small" USING btree ("image_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_featured_collections_small_locales_locale" ON "_homepage_v_blocks_featured_collections_small_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_featured_collections_small_locales_pa_idx" ON "_homepage_v_blocks_featured_collections_small_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_featured_collections_order_idx" ON "_homepage_v_blocks_featured_collections" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_featured_collections_parent_id_idx" ON "_homepage_v_blocks_featured_collections" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_featured_collections_path_idx" ON "_homepage_v_blocks_featured_collections" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_featured_collections_main_main_collec_idx" ON "_homepage_v_blocks_featured_collections" USING btree ("main_collection_id");
  CREATE INDEX "_homepage_v_blocks_featured_collections_main_main_image_idx" ON "_homepage_v_blocks_featured_collections" USING btree ("main_image_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_featured_collections_locales_locale_paren" ON "_homepage_v_blocks_featured_collections_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_featured_collections_locales_parent_i_idx" ON "_homepage_v_blocks_featured_collections_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_styles_items_order_idx" ON "_homepage_v_blocks_styles_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_styles_items_parent_id_idx" ON "_homepage_v_blocks_styles_items" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_styles_items_image_idx" ON "_homepage_v_blocks_styles_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_styles_items_locales_locale_parent_id_uni" ON "_homepage_v_blocks_styles_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_styles_items_locales_parent_id_idx" ON "_homepage_v_blocks_styles_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_styles_order_idx" ON "_homepage_v_blocks_styles" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_styles_parent_id_idx" ON "_homepage_v_blocks_styles" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_styles_path_idx" ON "_homepage_v_blocks_styles" USING btree ("_path");
  CREATE UNIQUE INDEX "_homepage_v_blocks_styles_locales_locale_parent_id_unique" ON "_homepage_v_blocks_styles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_styles_locales_parent_id_idx" ON "_homepage_v_blocks_styles_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_featured_products_tabs_order_idx" ON "_homepage_v_blocks_featured_products_tabs" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_featured_products_tabs_parent_id_idx" ON "_homepage_v_blocks_featured_products_tabs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_featured_products_tabs_locales_locale_par" ON "_homepage_v_blocks_featured_products_tabs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_featured_products_tabs_locales_parent_idx" ON "_homepage_v_blocks_featured_products_tabs_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_featured_products_order_idx" ON "_homepage_v_blocks_featured_products" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_featured_products_parent_id_idx" ON "_homepage_v_blocks_featured_products" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_featured_products_path_idx" ON "_homepage_v_blocks_featured_products" USING btree ("_path");
  CREATE UNIQUE INDEX "_homepage_v_blocks_featured_products_locales_locale_parent_i" ON "_homepage_v_blocks_featured_products_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_featured_products_locales_parent_id_idx" ON "_homepage_v_blocks_featured_products_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_spaces_items_order_idx" ON "_homepage_v_blocks_spaces_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_spaces_items_parent_id_idx" ON "_homepage_v_blocks_spaces_items" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_spaces_items_category_idx" ON "_homepage_v_blocks_spaces_items" USING btree ("category_id");
  CREATE INDEX "_homepage_v_blocks_spaces_items_image_idx" ON "_homepage_v_blocks_spaces_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_spaces_items_locales_locale_parent_id_uni" ON "_homepage_v_blocks_spaces_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_spaces_items_locales_parent_id_idx" ON "_homepage_v_blocks_spaces_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_spaces_order_idx" ON "_homepage_v_blocks_spaces" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_spaces_parent_id_idx" ON "_homepage_v_blocks_spaces" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_spaces_path_idx" ON "_homepage_v_blocks_spaces" USING btree ("_path");
  CREATE UNIQUE INDEX "_homepage_v_blocks_spaces_locales_locale_parent_id_unique" ON "_homepage_v_blocks_spaces_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_spaces_locales_parent_id_idx" ON "_homepage_v_blocks_spaces_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_journal_order_idx" ON "_homepage_v_blocks_journal" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_journal_parent_id_idx" ON "_homepage_v_blocks_journal" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_journal_path_idx" ON "_homepage_v_blocks_journal" USING btree ("_path");
  CREATE UNIQUE INDEX "_homepage_v_blocks_journal_locales_locale_parent_id_unique" ON "_homepage_v_blocks_journal_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_journal_locales_parent_id_idx" ON "_homepage_v_blocks_journal_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_brand_story_facts_order_idx" ON "_homepage_v_blocks_brand_story_facts" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_brand_story_facts_parent_id_idx" ON "_homepage_v_blocks_brand_story_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_brand_story_facts_locales_locale_parent_i" ON "_homepage_v_blocks_brand_story_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_brand_story_facts_locales_parent_id_idx" ON "_homepage_v_blocks_brand_story_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_brand_story_order_idx" ON "_homepage_v_blocks_brand_story" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_brand_story_parent_id_idx" ON "_homepage_v_blocks_brand_story" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_brand_story_path_idx" ON "_homepage_v_blocks_brand_story" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_brand_story_image_idx" ON "_homepage_v_blocks_brand_story" USING btree ("image_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_brand_story_locales_locale_parent_id_uniq" ON "_homepage_v_blocks_brand_story_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_brand_story_locales_parent_id_idx" ON "_homepage_v_blocks_brand_story_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_banner_order_idx" ON "_homepage_v_blocks_banner" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_banner_parent_id_idx" ON "_homepage_v_blocks_banner" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_banner_path_idx" ON "_homepage_v_blocks_banner" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_banner_image_idx" ON "_homepage_v_blocks_banner" USING btree ("image_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_banner_locales_locale_parent_id_unique" ON "_homepage_v_blocks_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_banner_locales_parent_id_idx" ON "_homepage_v_blocks_banner_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_cta_buttons_order_idx" ON "_homepage_v_blocks_cta_buttons" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_cta_buttons_parent_id_idx" ON "_homepage_v_blocks_cta_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_cta_buttons_locales_locale_parent_id_uniq" ON "_homepage_v_blocks_cta_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_cta_buttons_locales_parent_id_idx" ON "_homepage_v_blocks_cta_buttons_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_cta_order_idx" ON "_homepage_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_cta_parent_id_idx" ON "_homepage_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_cta_path_idx" ON "_homepage_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_cta_background_image_idx" ON "_homepage_v_blocks_cta" USING btree ("background_image_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_cta_locales_locale_parent_id_unique" ON "_homepage_v_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_cta_locales_parent_id_idx" ON "_homepage_v_blocks_cta_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_rich_text_order_idx" ON "_homepage_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_rich_text_parent_id_idx" ON "_homepage_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_rich_text_path_idx" ON "_homepage_v_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "_homepage_v_blocks_rich_text_locales_locale_parent_id_unique" ON "_homepage_v_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_rich_text_locales_parent_id_idx" ON "_homepage_v_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_version_seo_version_seo_image_idx" ON "_homepage_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_homepage_v_version_version__status_idx" ON "_homepage_v" USING btree ("version__status");
  CREATE INDEX "_homepage_v_created_at_idx" ON "_homepage_v" USING btree ("created_at");
  CREATE INDEX "_homepage_v_updated_at_idx" ON "_homepage_v" USING btree ("updated_at");
  CREATE INDEX "_homepage_v_snapshot_idx" ON "_homepage_v" USING btree ("snapshot");
  CREATE INDEX "_homepage_v_published_locale_idx" ON "_homepage_v" USING btree ("published_locale");
  CREATE INDEX "_homepage_v_latest_idx" ON "_homepage_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_homepage_v_locales_locale_parent_id_unique" ON "_homepage_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_locales_parent_id_idx" ON "_homepage_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_rels_order_idx" ON "_homepage_v_rels" USING btree ("order");
  CREATE INDEX "_homepage_v_rels_parent_idx" ON "_homepage_v_rels" USING btree ("parent_id");
  CREATE INDEX "_homepage_v_rels_path_idx" ON "_homepage_v_rels" USING btree ("path");
  CREATE INDEX "_homepage_v_rels_products_id_idx" ON "_homepage_v_rels" USING btree ("products_id");
  CREATE INDEX "_homepage_v_rels_posts_id_idx" ON "_homepage_v_rels" USING btree ("posts_id");
  CREATE INDEX "navigation_main_nav_order_idx" ON "navigation_main_nav" USING btree ("_order");
  CREATE INDEX "navigation_main_nav_parent_id_idx" ON "navigation_main_nav" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_main_nav_locales_locale_parent_id_unique" ON "navigation_main_nav_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_main_nav_locales_parent_id_idx" ON "navigation_main_nav_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_mega_menu_items_order_idx" ON "navigation_mega_menu_items" USING btree ("_order");
  CREATE INDEX "navigation_mega_menu_items_parent_id_idx" ON "navigation_mega_menu_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_mega_menu_items_locales_locale_parent_id_unique" ON "navigation_mega_menu_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_mega_menu_items_locales_parent_id_idx" ON "navigation_mega_menu_items_locales" USING btree ("_parent_id");
  CREATE INDEX "navigation_mega_menu_order_idx" ON "navigation_mega_menu" USING btree ("_order");
  CREATE INDEX "navigation_mega_menu_parent_id_idx" ON "navigation_mega_menu" USING btree ("_parent_id");
  CREATE INDEX "navigation_mega_menu_image_idx" ON "navigation_mega_menu" USING btree ("image_id");
  CREATE UNIQUE INDEX "navigation_mega_menu_locales_locale_parent_id_unique" ON "navigation_mega_menu_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_mega_menu_locales_parent_id_idx" ON "navigation_mega_menu_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_columns_links_locales_locale_parent_id_unique" ON "footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_links_locales_parent_id_idx" ON "footer_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_columns_locales_locale_parent_id_unique" ON "footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_locales_parent_id_idx" ON "footer_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_social_links_order_idx" ON "footer_social_links" USING btree ("_order");
  CREATE INDEX "footer_social_links_parent_id_idx" ON "footer_social_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_social_links_locales_locale_parent_id_unique" ON "footer_social_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_social_links_locales_parent_id_idx" ON "footer_social_links_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_locales_locale_parent_id_unique" ON "footer_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_locales_parent_id_idx" ON "footer_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "products_specs" CASCADE;
  DROP TABLE "products_specs_locales" CASCADE;
  DROP TABLE "products_variants" CASCADE;
  DROP TABLE "products_variants_locales" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "products_locales" CASCADE;
  DROP TABLE "products_rels" CASCADE;
  DROP TABLE "_products_v_version_specs" CASCADE;
  DROP TABLE "_products_v_version_specs_locales" CASCADE;
  DROP TABLE "_products_v_version_variants" CASCADE;
  DROP TABLE "_products_v_version_variants_locales" CASCADE;
  DROP TABLE "_products_v" CASCADE;
  DROP TABLE "_products_v_locales" CASCADE;
  DROP TABLE "_products_v_rels" CASCADE;
  DROP TABLE "product_imports_row_errors" CASCADE;
  DROP TABLE "product_imports" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "categories_locales" CASCADE;
  DROP TABLE "product_collections" CASCADE;
  DROP TABLE "product_collections_locales" CASCADE;
  DROP TABLE "product_collections_rels" CASCADE;
  DROP TABLE "_product_collections_v" CASCADE;
  DROP TABLE "_product_collections_v_locales" CASCADE;
  DROP TABLE "_product_collections_v_rels" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_rich_text_locales" CASCADE;
  DROP TABLE "pages_blocks_hero_slides" CASCADE;
  DROP TABLE "pages_blocks_hero_slides_locales" CASCADE;
  DROP TABLE "pages_blocks_hero_buttons" CASCADE;
  DROP TABLE "pages_blocks_hero_buttons_locales" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_banner" CASCADE;
  DROP TABLE "pages_blocks_banner_locales" CASCADE;
  DROP TABLE "pages_blocks_featured_collections_small" CASCADE;
  DROP TABLE "pages_blocks_featured_collections_small_locales" CASCADE;
  DROP TABLE "pages_blocks_featured_collections" CASCADE;
  DROP TABLE "pages_blocks_featured_collections_locales" CASCADE;
  DROP TABLE "pages_blocks_styles_items" CASCADE;
  DROP TABLE "pages_blocks_styles_items_locales" CASCADE;
  DROP TABLE "pages_blocks_styles" CASCADE;
  DROP TABLE "pages_blocks_styles_locales" CASCADE;
  DROP TABLE "pages_blocks_spaces_items" CASCADE;
  DROP TABLE "pages_blocks_spaces_items_locales" CASCADE;
  DROP TABLE "pages_blocks_spaces" CASCADE;
  DROP TABLE "pages_blocks_spaces_locales" CASCADE;
  DROP TABLE "pages_blocks_featured_products_tabs" CASCADE;
  DROP TABLE "pages_blocks_featured_products_tabs_locales" CASCADE;
  DROP TABLE "pages_blocks_featured_products" CASCADE;
  DROP TABLE "pages_blocks_featured_products_locales" CASCADE;
  DROP TABLE "pages_blocks_journal" CASCADE;
  DROP TABLE "pages_blocks_journal_locales" CASCADE;
  DROP TABLE "pages_blocks_brand_story_facts" CASCADE;
  DROP TABLE "pages_blocks_brand_story_facts_locales" CASCADE;
  DROP TABLE "pages_blocks_brand_story" CASCADE;
  DROP TABLE "pages_blocks_brand_story_locales" CASCADE;
  DROP TABLE "pages_blocks_cta_buttons" CASCADE;
  DROP TABLE "pages_blocks_cta_buttons_locales" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages_blocks_cta_locales" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_slides" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_slides_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_buttons_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_banner" CASCADE;
  DROP TABLE "_pages_v_blocks_banner_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_collections_small" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_collections_small_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_collections" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_collections_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_styles_items" CASCADE;
  DROP TABLE "_pages_v_blocks_styles_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_styles" CASCADE;
  DROP TABLE "_pages_v_blocks_styles_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_spaces_items" CASCADE;
  DROP TABLE "_pages_v_blocks_spaces_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_spaces" CASCADE;
  DROP TABLE "_pages_v_blocks_spaces_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_products_tabs" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_products_tabs_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_products" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_products_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_journal" CASCADE;
  DROP TABLE "_pages_v_blocks_journal_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_brand_story_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_brand_story_facts_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_brand_story" CASCADE;
  DROP TABLE "_pages_v_blocks_brand_story_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_buttons_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_locales" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "leads_notes" CASCADE;
  DROP TABLE "leads_status_history" CASCADE;
  DROP TABLE "leads" CASCADE;
  DROP TABLE "appointments" CASCADE;
  DROP TABLE "orders_items" CASCADE;
  DROP TABLE "orders" CASCADE;
  DROP TABLE "users_roles" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "audit_logs" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings_opening_hours" CASCADE;
  DROP TABLE "site_settings_notification_emails" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TABLE "homepage_blocks_hero_slides" CASCADE;
  DROP TABLE "homepage_blocks_hero_slides_locales" CASCADE;
  DROP TABLE "homepage_blocks_hero_buttons" CASCADE;
  DROP TABLE "homepage_blocks_hero_buttons_locales" CASCADE;
  DROP TABLE "homepage_blocks_hero" CASCADE;
  DROP TABLE "homepage_blocks_hero_locales" CASCADE;
  DROP TABLE "homepage_blocks_featured_collections_small" CASCADE;
  DROP TABLE "homepage_blocks_featured_collections_small_locales" CASCADE;
  DROP TABLE "homepage_blocks_featured_collections" CASCADE;
  DROP TABLE "homepage_blocks_featured_collections_locales" CASCADE;
  DROP TABLE "homepage_blocks_styles_items" CASCADE;
  DROP TABLE "homepage_blocks_styles_items_locales" CASCADE;
  DROP TABLE "homepage_blocks_styles" CASCADE;
  DROP TABLE "homepage_blocks_styles_locales" CASCADE;
  DROP TABLE "homepage_blocks_featured_products_tabs" CASCADE;
  DROP TABLE "homepage_blocks_featured_products_tabs_locales" CASCADE;
  DROP TABLE "homepage_blocks_featured_products" CASCADE;
  DROP TABLE "homepage_blocks_featured_products_locales" CASCADE;
  DROP TABLE "homepage_blocks_spaces_items" CASCADE;
  DROP TABLE "homepage_blocks_spaces_items_locales" CASCADE;
  DROP TABLE "homepage_blocks_spaces" CASCADE;
  DROP TABLE "homepage_blocks_spaces_locales" CASCADE;
  DROP TABLE "homepage_blocks_journal" CASCADE;
  DROP TABLE "homepage_blocks_journal_locales" CASCADE;
  DROP TABLE "homepage_blocks_brand_story_facts" CASCADE;
  DROP TABLE "homepage_blocks_brand_story_facts_locales" CASCADE;
  DROP TABLE "homepage_blocks_brand_story" CASCADE;
  DROP TABLE "homepage_blocks_brand_story_locales" CASCADE;
  DROP TABLE "homepage_blocks_banner" CASCADE;
  DROP TABLE "homepage_blocks_banner_locales" CASCADE;
  DROP TABLE "homepage_blocks_cta_buttons" CASCADE;
  DROP TABLE "homepage_blocks_cta_buttons_locales" CASCADE;
  DROP TABLE "homepage_blocks_cta" CASCADE;
  DROP TABLE "homepage_blocks_cta_locales" CASCADE;
  DROP TABLE "homepage_blocks_rich_text" CASCADE;
  DROP TABLE "homepage_blocks_rich_text_locales" CASCADE;
  DROP TABLE "homepage" CASCADE;
  DROP TABLE "homepage_locales" CASCADE;
  DROP TABLE "homepage_rels" CASCADE;
  DROP TABLE "_homepage_v_blocks_hero_slides" CASCADE;
  DROP TABLE "_homepage_v_blocks_hero_slides_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_hero_buttons" CASCADE;
  DROP TABLE "_homepage_v_blocks_hero_buttons_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_hero" CASCADE;
  DROP TABLE "_homepage_v_blocks_hero_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_featured_collections_small" CASCADE;
  DROP TABLE "_homepage_v_blocks_featured_collections_small_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_featured_collections" CASCADE;
  DROP TABLE "_homepage_v_blocks_featured_collections_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_styles_items" CASCADE;
  DROP TABLE "_homepage_v_blocks_styles_items_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_styles" CASCADE;
  DROP TABLE "_homepage_v_blocks_styles_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_featured_products_tabs" CASCADE;
  DROP TABLE "_homepage_v_blocks_featured_products_tabs_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_featured_products" CASCADE;
  DROP TABLE "_homepage_v_blocks_featured_products_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_spaces_items" CASCADE;
  DROP TABLE "_homepage_v_blocks_spaces_items_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_spaces" CASCADE;
  DROP TABLE "_homepage_v_blocks_spaces_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_journal" CASCADE;
  DROP TABLE "_homepage_v_blocks_journal_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_brand_story_facts" CASCADE;
  DROP TABLE "_homepage_v_blocks_brand_story_facts_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_brand_story" CASCADE;
  DROP TABLE "_homepage_v_blocks_brand_story_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_banner" CASCADE;
  DROP TABLE "_homepage_v_blocks_banner_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_cta_buttons" CASCADE;
  DROP TABLE "_homepage_v_blocks_cta_buttons_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_cta" CASCADE;
  DROP TABLE "_homepage_v_blocks_cta_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_rich_text" CASCADE;
  DROP TABLE "_homepage_v_blocks_rich_text_locales" CASCADE;
  DROP TABLE "_homepage_v" CASCADE;
  DROP TABLE "_homepage_v_locales" CASCADE;
  DROP TABLE "_homepage_v_rels" CASCADE;
  DROP TABLE "navigation_main_nav" CASCADE;
  DROP TABLE "navigation_main_nav_locales" CASCADE;
  DROP TABLE "navigation_mega_menu_items" CASCADE;
  DROP TABLE "navigation_mega_menu_items_locales" CASCADE;
  DROP TABLE "navigation_mega_menu" CASCADE;
  DROP TABLE "navigation_mega_menu_locales" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns_links_locales" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_columns_locales" CASCADE;
  DROP TABLE "footer_social_links" CASCADE;
  DROP TABLE "footer_social_links_locales" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_products_availability";
  DROP TYPE "public"."enum_products_status";
  DROP TYPE "public"."enum__products_v_version_availability";
  DROP TYPE "public"."enum__products_v_version_status";
  DROP TYPE "public"."enum__products_v_published_locale";
  DROP TYPE "public"."enum_product_imports_mode";
  DROP TYPE "public"."enum_product_imports_publish_mode";
  DROP TYPE "public"."enum_product_imports_status";
  DROP TYPE "public"."enum_product_collections_status";
  DROP TYPE "public"."enum__product_collections_v_version_status";
  DROP TYPE "public"."enum__product_collections_v_published_locale";
  DROP TYPE "public"."enum_pages_blocks_rich_text_width";
  DROP TYPE "public"."enum_pages_blocks_hero_buttons_action";
  DROP TYPE "public"."enum_pages_blocks_hero_buttons_style";
  DROP TYPE "public"."enum_pages_blocks_banner_variant";
  DROP TYPE "public"."enum_pages_blocks_featured_collections_small_source";
  DROP TYPE "public"."enum_pages_blocks_featured_collections_main_source";
  DROP TYPE "public"."enum_pages_blocks_cta_buttons_action";
  DROP TYPE "public"."enum_pages_blocks_cta_buttons_style";
  DROP TYPE "public"."enum_pages_blocks_cta_theme";
  DROP TYPE "public"."enum_pages_page_type";
  DROP TYPE "public"."enum_pages_policy_type";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__pages_v_blocks_hero_buttons_action";
  DROP TYPE "public"."enum__pages_v_blocks_hero_buttons_style";
  DROP TYPE "public"."enum__pages_v_blocks_banner_variant";
  DROP TYPE "public"."enum__pages_v_blocks_featured_collections_small_source";
  DROP TYPE "public"."enum__pages_v_blocks_featured_collections_main_source";
  DROP TYPE "public"."enum__pages_v_blocks_cta_buttons_action";
  DROP TYPE "public"."enum__pages_v_blocks_cta_buttons_style";
  DROP TYPE "public"."enum__pages_v_blocks_cta_theme";
  DROP TYPE "public"."enum__pages_v_version_page_type";
  DROP TYPE "public"."enum__pages_v_version_policy_type";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum__posts_v_published_locale";
  DROP TYPE "public"."enum_leads_status_history_from";
  DROP TYPE "public"."enum_leads_status_history_to";
  DROP TYPE "public"."enum_leads_type";
  DROP TYPE "public"."enum_leads_source";
  DROP TYPE "public"."enum_leads_status";
  DROP TYPE "public"."enum_appointments_status";
  DROP TYPE "public"."enum_orders_payment_method";
  DROP TYPE "public"."enum_orders_payment_status";
  DROP TYPE "public"."enum_orders_status";
  DROP TYPE "public"."enum_users_roles";
  DROP TYPE "public"."enum_audit_logs_action";
  DROP TYPE "public"."enum_site_settings_opening_hours_day_of_week";
  DROP TYPE "public"."enum_homepage_blocks_hero_buttons_action";
  DROP TYPE "public"."enum_homepage_blocks_hero_buttons_style";
  DROP TYPE "public"."enum_homepage_blocks_featured_collections_small_source";
  DROP TYPE "public"."enum_homepage_blocks_featured_collections_main_source";
  DROP TYPE "public"."enum_homepage_blocks_banner_variant";
  DROP TYPE "public"."enum_homepage_blocks_cta_buttons_action";
  DROP TYPE "public"."enum_homepage_blocks_cta_buttons_style";
  DROP TYPE "public"."enum_homepage_blocks_cta_theme";
  DROP TYPE "public"."enum_homepage_blocks_rich_text_width";
  DROP TYPE "public"."enum_homepage_status";
  DROP TYPE "public"."enum__homepage_v_blocks_hero_buttons_action";
  DROP TYPE "public"."enum__homepage_v_blocks_hero_buttons_style";
  DROP TYPE "public"."enum__homepage_v_blocks_featured_collections_small_source";
  DROP TYPE "public"."enum__homepage_v_blocks_featured_collections_main_source";
  DROP TYPE "public"."enum__homepage_v_blocks_banner_variant";
  DROP TYPE "public"."enum__homepage_v_blocks_cta_buttons_action";
  DROP TYPE "public"."enum__homepage_v_blocks_cta_buttons_style";
  DROP TYPE "public"."enum__homepage_v_blocks_cta_theme";
  DROP TYPE "public"."enum__homepage_v_blocks_rich_text_width";
  DROP TYPE "public"."enum__homepage_v_version_status";
  DROP TYPE "public"."enum__homepage_v_published_locale";
  DROP TYPE "public"."enum_footer_social_links_platform";`)
}
