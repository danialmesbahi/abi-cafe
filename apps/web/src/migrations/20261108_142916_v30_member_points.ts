import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_member_points_reason" AS ENUM('order', 'correction', 'gift');
  ALTER TYPE "public"."enum_users_keys" ADD VALUE 'points' BEFORE 'games';
  CREATE TABLE "member_points" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"member_id" integer NOT NULL,
  	"points" numeric NOT NULL,
  	"order_amount" numeric,
  	"reason" "enum_member_points_reason" DEFAULT 'order' NOT NULL,
  	"staff_id" integer,
  	"day" varchar NOT NULL,
  	"day_slot" varchar,
  	"reverses_id" integer,
  	"reversed_by_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "card_rules" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tomans_per_point" numeric DEFAULT 10000 NOT NULL,
  	"daily_stamps" numeric DEFAULT 3 NOT NULL,
  	"window_days" numeric DEFAULT 90 NOT NULL,
  	"madd_at" numeric DEFAULT 100 NOT NULL,
  	"toofan_at" numeric DEFAULT 300 NOT NULL,
  	"omgh_at" numeric DEFAULT 800 NOT NULL,
  	"nahang_seats" numeric DEFAULT 40 NOT NULL,
  	"absence_days" numeric DEFAULT 30 NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "members" ADD COLUMN "member_no" numeric;
  ALTER TABLE "members" ADD COLUMN "code_secret" varchar;
  ALTER TABLE "members" ADD COLUMN "printed_code" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "member_points_id" integer;
  ALTER TABLE "member_points" ADD CONSTRAINT "member_points_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "member_points" ADD CONSTRAINT "member_points_staff_id_users_id_fk" FOREIGN KEY ("staff_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "member_points" ADD CONSTRAINT "member_points_reverses_id_member_points_id_fk" FOREIGN KEY ("reverses_id") REFERENCES "public"."member_points"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "member_points" ADD CONSTRAINT "member_points_reversed_by_id_member_points_id_fk" FOREIGN KEY ("reversed_by_id") REFERENCES "public"."member_points"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "member_points_member_idx" ON "member_points" USING btree ("member_id");
  CREATE INDEX "member_points_reason_idx" ON "member_points" USING btree ("reason");
  CREATE INDEX "member_points_staff_idx" ON "member_points" USING btree ("staff_id");
  CREATE INDEX "member_points_day_idx" ON "member_points" USING btree ("day");
  CREATE UNIQUE INDEX "member_points_day_slot_idx" ON "member_points" USING btree ("day_slot");
  CREATE UNIQUE INDEX "member_points_reverses_idx" ON "member_points" USING btree ("reverses_id");
  CREATE INDEX "member_points_reversed_by_idx" ON "member_points" USING btree ("reversed_by_id");
  CREATE INDEX "member_points_updated_at_idx" ON "member_points" USING btree ("updated_at");
  CREATE INDEX "member_points_created_at_idx" ON "member_points" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_member_points_fk" FOREIGN KEY ("member_points_id") REFERENCES "public"."member_points"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "members_member_no_idx" ON "members" USING btree ("member_no");
  CREATE UNIQUE INDEX "members_printed_code_idx" ON "members" USING btree ("printed_code");
  CREATE INDEX "payload_locked_documents_rels_member_points_id_idx" ON "payload_locked_documents_rels" USING btree ("member_points_id");
  UPDATE "members" m SET "member_no" = n.rn FROM (SELECT "id", row_number() OVER (ORDER BY "created_at", "id") AS rn FROM "members") n WHERE m."id" = n."id";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "member_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "card_rules" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "member_points" CASCADE;
  DROP TABLE "card_rules" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_member_points_fk";
  
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_users_keys";
  CREATE TYPE "public"."enum_users_keys" AS ENUM('today', 'prices', 'menu', 'journal', 'art', 'events', 'music', 'home', 'voices', 'surveys', 'tables', 'games', 'reports', 'settings', 'tasks', 'staff');
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE "public"."enum_users_keys" USING "value"::"public"."enum_users_keys";
  DROP INDEX "members_member_no_idx";
  DROP INDEX "members_printed_code_idx";
  DROP INDEX "payload_locked_documents_rels_member_points_id_idx";
  ALTER TABLE "members" DROP COLUMN "member_no";
  ALTER TABLE "members" DROP COLUMN "code_secret";
  ALTER TABLE "members" DROP COLUMN "printed_code";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "member_points_id";
  DROP TYPE "public"."enum_member_points_reason";`)
}
