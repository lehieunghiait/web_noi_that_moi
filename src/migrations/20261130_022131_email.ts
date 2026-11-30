import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_leads_language" AS ENUM('vi', 'en');
  CREATE TYPE "public"."enum_appointments_language" AS ENUM('vi', 'en');
  CREATE TYPE "public"."enum_orders_language" AS ENUM('vi', 'en');
  CREATE TYPE "public"."enum_email_logs_event" AS ENUM('order.created.staff', 'order.created.customer', 'order.status.customer', 'order.payment.customer', 'lead.created.staff', 'lead.created.customer', 'appointment.created.staff', 'appointment.created.customer', 'appointment.status.customer', 'assigned.staff', 'test');
  CREATE TYPE "public"."enum_email_logs_status" AS ENUM('queued', 'sent', 'delivery_delayed', 'delivered', 'opened', 'clicked', 'bounced', 'complained', 'failed', 'skipped');
  CREATE TYPE "public"."enum_email_logs_provider" AS ENUM('resend', 'mock');
  CREATE TYPE "public"."enum_email_logs_locale" AS ENUM('vi', 'en');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'sendEmail');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'sendEmail');
  CREATE TYPE "public"."enum_email_settings_staff_recipients_events" AS ENUM('order', 'lead', 'appointment');
  CREATE TYPE "public"."enum_email_settings_order_status_customer_statuses" AS ENUM('processing', 'delivering', 'completed', 'cancelled');
  CREATE TYPE "public"."enum_email_settings_appointment_status_customer_statuses" AS ENUM('confirmed', 'cancelled');
  CREATE TABLE "email_logs_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" varchar,
  	"at" timestamp(3) with time zone,
  	"webhook_id" varchar,
  	"detail" jsonb
  );
  
  CREATE TABLE "email_logs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"to" varchar NOT NULL,
  	"event" "enum_email_logs_event" NOT NULL,
  	"subject" varchar NOT NULL,
  	"status" "enum_email_logs_status" DEFAULT 'queued' NOT NULL,
  	"provider" "enum_email_logs_provider",
  	"message_id" varchar,
  	"locale" "enum_email_logs_locale" DEFAULT 'vi',
  	"sent_at" timestamp(3) with time zone,
  	"delivered_at" timestamp(3) with time zone,
  	"opened_at" timestamp(3) with time zone,
  	"open_count" numeric DEFAULT 0,
  	"clicked_at" timestamp(3) with time zone,
  	"click_count" numeric DEFAULT 0,
  	"bounced_at" timestamp(3) with time zone,
  	"error" varchar,
  	"attempts" numeric DEFAULT 0,
  	"triggered_by_id" integer,
  	"from" varchar,
  	"reply_to" varchar,
  	"template" varchar,
  	"props" jsonb,
  	"html" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "email_logs_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"orders_id" integer,
  	"leads_id" integer,
  	"appointments_id" integer
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "email_settings_staff_recipients_events" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_email_settings_staff_recipients_events",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "email_settings_staff_recipients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL
  );
  
  CREATE TABLE "email_settings_order_status_customer_statuses" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_email_settings_order_status_customer_statuses",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "email_settings_appointment_status_customer_statuses" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_email_settings_appointment_status_customer_statuses",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "email_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"from_name" varchar,
  	"from_email" varchar,
  	"reply_to" varchar,
  	"notify_admins" boolean DEFAULT false,
  	"notify_assignee" boolean DEFAULT true,
  	"order_created_staff_enabled" boolean DEFAULT true,
  	"order_created_customer_enabled" boolean DEFAULT true,
  	"order_status_customer_enabled" boolean DEFAULT true,
  	"order_payment_customer_enabled" boolean DEFAULT true,
  	"lead_created_staff_enabled" boolean DEFAULT true,
  	"lead_created_customer_enabled" boolean DEFAULT true,
  	"appointment_created_staff_enabled" boolean DEFAULT true,
  	"appointment_created_customer_enabled" boolean DEFAULT true,
  	"appointment_status_customer_enabled" boolean DEFAULT true,
  	"assigned_staff_enabled" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "email_settings_locales" (
  	"order_created_staff_subject" varchar,
  	"order_created_staff_intro" varchar,
  	"order_created_customer_subject" varchar,
  	"order_created_customer_intro" varchar,
  	"order_status_customer_subject" varchar,
  	"order_status_customer_intro" varchar,
  	"order_payment_customer_subject" varchar,
  	"order_payment_customer_intro" varchar,
  	"lead_created_staff_subject" varchar,
  	"lead_created_staff_intro" varchar,
  	"lead_created_customer_subject" varchar,
  	"lead_created_customer_intro" varchar,
  	"appointment_created_staff_subject" varchar,
  	"appointment_created_staff_intro" varchar,
  	"appointment_created_customer_subject" varchar,
  	"appointment_created_customer_intro" varchar,
  	"appointment_status_customer_subject" varchar,
  	"appointment_status_customer_intro" varchar,
  	"assigned_staff_subject" varchar,
  	"assigned_staff_intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "site_settings_notification_emails" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "site_settings_notification_emails" CASCADE;
  ALTER TABLE "leads" ADD COLUMN "language" "enum_leads_language" DEFAULT 'vi';
  ALTER TABLE "appointments" ADD COLUMN "email" varchar;
  ALTER TABLE "appointments" ADD COLUMN "language" "enum_appointments_language" DEFAULT 'vi';
  ALTER TABLE "orders" ADD COLUMN "language" "enum_orders_language" DEFAULT 'vi';
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "email_logs_id" integer;
  ALTER TABLE "email_logs_events" ADD CONSTRAINT "email_logs_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."email_logs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "email_logs" ADD CONSTRAINT "email_logs_triggered_by_id_users_id_fk" FOREIGN KEY ("triggered_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "email_logs_rels" ADD CONSTRAINT "email_logs_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."email_logs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "email_logs_rels" ADD CONSTRAINT "email_logs_rels_orders_fk" FOREIGN KEY ("orders_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "email_logs_rels" ADD CONSTRAINT "email_logs_rels_leads_fk" FOREIGN KEY ("leads_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "email_logs_rels" ADD CONSTRAINT "email_logs_rels_appointments_fk" FOREIGN KEY ("appointments_id") REFERENCES "public"."appointments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "email_settings_staff_recipients_events" ADD CONSTRAINT "email_settings_staff_recipients_events_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."email_settings_staff_recipients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "email_settings_staff_recipients" ADD CONSTRAINT "email_settings_staff_recipients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."email_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "email_settings_order_status_customer_statuses" ADD CONSTRAINT "email_settings_order_status_customer_statuses_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."email_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "email_settings_appointment_status_customer_statuses" ADD CONSTRAINT "email_settings_appointment_status_customer_statuses_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."email_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "email_settings_locales" ADD CONSTRAINT "email_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."email_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "email_logs_events_order_idx" ON "email_logs_events" USING btree ("_order");
  CREATE INDEX "email_logs_events_parent_id_idx" ON "email_logs_events" USING btree ("_parent_id");
  CREATE INDEX "email_logs_to_idx" ON "email_logs" USING btree ("to");
  CREATE INDEX "email_logs_event_idx" ON "email_logs" USING btree ("event");
  CREATE INDEX "email_logs_status_idx" ON "email_logs" USING btree ("status");
  CREATE INDEX "email_logs_message_id_idx" ON "email_logs" USING btree ("message_id");
  CREATE INDEX "email_logs_triggered_by_idx" ON "email_logs" USING btree ("triggered_by_id");
  CREATE INDEX "email_logs_updated_at_idx" ON "email_logs" USING btree ("updated_at");
  CREATE INDEX "email_logs_created_at_idx" ON "email_logs" USING btree ("created_at");
  CREATE INDEX "email_logs_rels_order_idx" ON "email_logs_rels" USING btree ("order");
  CREATE INDEX "email_logs_rels_parent_idx" ON "email_logs_rels" USING btree ("parent_id");
  CREATE INDEX "email_logs_rels_path_idx" ON "email_logs_rels" USING btree ("path");
  CREATE INDEX "email_logs_rels_orders_id_idx" ON "email_logs_rels" USING btree ("orders_id");
  CREATE INDEX "email_logs_rels_leads_id_idx" ON "email_logs_rels" USING btree ("leads_id");
  CREATE INDEX "email_logs_rels_appointments_id_idx" ON "email_logs_rels" USING btree ("appointments_id");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "email_settings_staff_recipients_events_order_idx" ON "email_settings_staff_recipients_events" USING btree ("order");
  CREATE INDEX "email_settings_staff_recipients_events_parent_idx" ON "email_settings_staff_recipients_events" USING btree ("parent_id");
  CREATE INDEX "email_settings_staff_recipients_order_idx" ON "email_settings_staff_recipients" USING btree ("_order");
  CREATE INDEX "email_settings_staff_recipients_parent_id_idx" ON "email_settings_staff_recipients" USING btree ("_parent_id");
  CREATE INDEX "email_settings_order_status_customer_statuses_order_idx" ON "email_settings_order_status_customer_statuses" USING btree ("order");
  CREATE INDEX "email_settings_order_status_customer_statuses_parent_idx" ON "email_settings_order_status_customer_statuses" USING btree ("parent_id");
  CREATE INDEX "email_settings_appointment_status_customer_statuses_order_idx" ON "email_settings_appointment_status_customer_statuses" USING btree ("order");
  CREATE INDEX "email_settings_appointment_status_customer_statuses_parent_idx" ON "email_settings_appointment_status_customer_statuses" USING btree ("parent_id");
  CREATE UNIQUE INDEX "email_settings_locales_locale_parent_id_unique" ON "email_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "email_settings_locales_parent_id_idx" ON "email_settings_locales" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_email_logs_fk" FOREIGN KEY ("email_logs_id") REFERENCES "public"."email_logs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_email_logs_id_idx" ON "payload_locked_documents_rels" USING btree ("email_logs_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_settings_notification_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL
  );
  
  ALTER TABLE "email_logs_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "email_logs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "email_logs_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs_log" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "email_settings_staff_recipients_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "email_settings_staff_recipients" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "email_settings_order_status_customer_statuses" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "email_settings_appointment_status_customer_statuses" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "email_settings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "email_settings_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "email_logs_events" CASCADE;
  DROP TABLE "email_logs" CASCADE;
  DROP TABLE "email_logs_rels" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "email_settings_staff_recipients_events" CASCADE;
  DROP TABLE "email_settings_staff_recipients" CASCADE;
  DROP TABLE "email_settings_order_status_customer_statuses" CASCADE;
  DROP TABLE "email_settings_appointment_status_customer_statuses" CASCADE;
  DROP TABLE "email_settings" CASCADE;
  DROP TABLE "email_settings_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_email_logs_fk";
  
  DROP INDEX IF EXISTS "payload_locked_documents_rels_email_logs_id_idx";
  ALTER TABLE "site_settings_notification_emails" ADD CONSTRAINT "site_settings_notification_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_notification_emails_order_idx" ON "site_settings_notification_emails" USING btree ("_order");
  CREATE INDEX "site_settings_notification_emails_parent_id_idx" ON "site_settings_notification_emails" USING btree ("_parent_id");
  ALTER TABLE "leads" DROP COLUMN "language";
  ALTER TABLE "appointments" DROP COLUMN "email";
  ALTER TABLE "appointments" DROP COLUMN "language";
  ALTER TABLE "orders" DROP COLUMN "language";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "email_logs_id";
  DROP TYPE "public"."enum_leads_language";
  DROP TYPE "public"."enum_appointments_language";
  DROP TYPE "public"."enum_orders_language";
  DROP TYPE "public"."enum_email_logs_event";
  DROP TYPE "public"."enum_email_logs_status";
  DROP TYPE "public"."enum_email_logs_provider";
  DROP TYPE "public"."enum_email_logs_locale";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_email_settings_staff_recipients_events";
  DROP TYPE "public"."enum_email_settings_order_status_customer_statuses";
  DROP TYPE "public"."enum_email_settings_appointment_status_customer_statuses";`)
}
