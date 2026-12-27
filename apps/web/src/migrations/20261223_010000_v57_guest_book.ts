import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * «دفتر مهمان‌ها» and the stamped bill: a stamp may carry the printed bill's number (unique per
 * day), a card carries the café's labels, staff keep dated notes about a guest, and the new
 * «دفتر مهمان‌ها» key exists. The key is handed out in v57a, because Postgres can't use a new enum
 * value in the transaction that adds it.
 */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`ALTER TYPE "public"."enum_users_keys" ADD VALUE IF NOT EXISTS 'guests' BEFORE 'points';
  ALTER TABLE "members" ADD COLUMN IF NOT EXISTS "tags" jsonb;
  ALTER TABLE "member_points" ADD COLUMN IF NOT EXISTS "bill_no" varchar;
  ALTER TABLE "member_points" ADD COLUMN IF NOT EXISTS "bill_slot" varchar;
  CREATE INDEX IF NOT EXISTS "member_points_bill_no_idx" ON "member_points" USING btree ("bill_no");
  CREATE UNIQUE INDEX IF NOT EXISTS "member_points_bill_slot_idx" ON "member_points" USING btree ("bill_slot");
  CREATE TABLE IF NOT EXISTS "member_notes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"member_id" integer NOT NULL,
  	"text" varchar NOT NULL,
  	"staff_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  ALTER TABLE "member_notes" ADD CONSTRAINT "member_notes_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "member_notes" ADD CONSTRAINT "member_notes_staff_id_users_id_fk" FOREIGN KEY ("staff_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "member_notes_member_idx" ON "member_notes" USING btree ("member_id");
  CREATE INDEX "member_notes_staff_idx" ON "member_notes" USING btree ("staff_id");
  CREATE INDEX "member_notes_updated_at_idx" ON "member_notes" USING btree ("updated_at");
  CREATE INDEX "member_notes_created_at_idx" ON "member_notes" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "member_notes_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_member_notes_fk" FOREIGN KEY ("member_notes_id") REFERENCES "public"."member_notes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_member_notes_id_idx" ON "payload_locked_documents_rels" USING btree ("member_notes_id");`)
}

/** The enum value stays (Postgres can't take one out); nothing reads it without the code. */
export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "member_notes_id";
  DROP TABLE IF EXISTS "member_notes" CASCADE;
  DROP INDEX IF EXISTS "member_points_bill_slot_idx";
  DROP INDEX IF EXISTS "member_points_bill_no_idx";
  ALTER TABLE "member_points" DROP COLUMN IF EXISTS "bill_slot";
  ALTER TABLE "member_points" DROP COLUMN IF EXISTS "bill_no";
  ALTER TABLE "members" DROP COLUMN IF EXISTS "tags";`)
}
