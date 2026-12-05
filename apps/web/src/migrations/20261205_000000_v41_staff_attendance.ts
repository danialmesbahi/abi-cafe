import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
CREATE TYPE "public"."enum_attendance_entries_status" AS ENUM('open', 'pending', 'approved', 'void');
CREATE TYPE "public"."enum_attendance_entries_arrival" AS ENUM('inside', 'outside', 'uncertain', 'unavailable', 'unconfigured');
CREATE TYPE "public"."enum_attendance_entries_departure" AS ENUM('inside', 'outside', 'uncertain', 'unavailable', 'unconfigured');
CREATE TABLE "attendance_entries" (
	"id" serial PRIMARY KEY NOT NULL,
	"person_id" integer,
	"revision" numeric DEFAULT 1 NOT NULL,
	"start" timestamp(3) with time zone NOT NULL,
	"end" timestamp(3) with time zone,
	"status" "enum_attendance_entries_status" NOT NULL,
	"arrival" "enum_attendance_entries_arrival" NOT NULL,
	"departure" "enum_attendance_entries_departure",
	"history" jsonb,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "attendance_plans" (
	"id" serial PRIMARY KEY NOT NULL,
	"person_id" integer,
	"revision" numeric DEFAULT 1 NOT NULL,
	"effective" varchar NOT NULL,
	"daily_minutes" numeric NOT NULL,
	"week_mask" numeric NOT NULL,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "attendance_sites" (
	"id" serial PRIMARY KEY NOT NULL,
	"revision" numeric DEFAULT 1 NOT NULL,
	"code" varchar NOT NULL,
	"fence" jsonb,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

ALTER TABLE "attendance_entries" ADD CONSTRAINT "attendance_entries_person_id_users_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "attendance_plans" ADD CONSTRAINT "attendance_plans_person_id_users_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
CREATE INDEX "attendance_entries_person_idx" ON "attendance_entries" USING btree ("person_id");
CREATE INDEX "attendance_entries_start_idx" ON "attendance_entries" USING btree ("start");
CREATE INDEX "attendance_entries_end_idx" ON "attendance_entries" USING btree ("end");
CREATE INDEX "attendance_entries_updated_at_idx" ON "attendance_entries" USING btree ("updated_at");
CREATE INDEX "attendance_entries_created_at_idx" ON "attendance_entries" USING btree ("created_at");
CREATE INDEX "person_start_2_idx" ON "attendance_entries" USING btree ("person_id","start");
CREATE INDEX "person_status_idx" ON "attendance_entries" USING btree ("person_id","status");
CREATE INDEX "attendance_plans_person_idx" ON "attendance_plans" USING btree ("person_id");
CREATE INDEX "attendance_plans_effective_idx" ON "attendance_plans" USING btree ("effective");
CREATE INDEX "attendance_plans_updated_at_idx" ON "attendance_plans" USING btree ("updated_at");
CREATE INDEX "attendance_plans_created_at_idx" ON "attendance_plans" USING btree ("created_at");
CREATE UNIQUE INDEX "person_effective_idx" ON "attendance_plans" USING btree ("person_id","effective");
CREATE UNIQUE INDEX "attendance_sites_code_idx" ON "attendance_sites" USING btree ("code");
CREATE INDEX "attendance_sites_updated_at_idx" ON "attendance_sites" USING btree ("updated_at");
CREATE INDEX "attendance_sites_created_at_idx" ON "attendance_sites" USING btree ("created_at");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
DROP TABLE "attendance_entries" CASCADE;
DROP TABLE "attendance_plans" CASCADE;
DROP TABLE "attendance_sites" CASCADE;
DROP TYPE "public"."enum_attendance_entries_status";
DROP TYPE "public"."enum_attendance_entries_arrival";
DROP TYPE "public"."enum_attendance_entries_departure";
  `)
}
