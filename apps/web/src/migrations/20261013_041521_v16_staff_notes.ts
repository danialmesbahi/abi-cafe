import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_staff_notes_kind" AS ENUM('task', 'note');
  CREATE TYPE "public"."enum_staff_notes_repeat" AS ENUM('once', 'daily');
  ALTER TYPE "public"."enum_users_keys" ADD VALUE 'tasks' BEFORE 'staff';
  CREATE TABLE "staff_notes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum_staff_notes_kind" DEFAULT 'task' NOT NULL,
  	"text" varchar NOT NULL,
  	"detail" varchar,
  	"everyone" boolean DEFAULT false,
  	"repeat" "enum_staff_notes_repeat" DEFAULT 'once' NOT NULL,
  	"active" boolean DEFAULT true,
  	"author_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "staff_notes_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "staff_note_marks" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"note_id" integer,
  	"person_id" integer,
  	"day" varchar NOT NULL,
  	"seen_at" timestamp(3) with time zone,
  	"done_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "staff_notes_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "staff_note_marks_id" integer;
  ALTER TABLE "staff_notes" ADD CONSTRAINT "staff_notes_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "staff_notes_rels" ADD CONSTRAINT "staff_notes_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."staff_notes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "staff_notes_rels" ADD CONSTRAINT "staff_notes_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "staff_note_marks" ADD CONSTRAINT "staff_note_marks_note_id_staff_notes_id_fk" FOREIGN KEY ("note_id") REFERENCES "public"."staff_notes"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "staff_note_marks" ADD CONSTRAINT "staff_note_marks_person_id_users_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "staff_notes_everyone_idx" ON "staff_notes" USING btree ("everyone");
  CREATE INDEX "staff_notes_active_idx" ON "staff_notes" USING btree ("active");
  CREATE INDEX "staff_notes_author_idx" ON "staff_notes" USING btree ("author_id");
  CREATE INDEX "staff_notes_updated_at_idx" ON "staff_notes" USING btree ("updated_at");
  CREATE INDEX "staff_notes_created_at_idx" ON "staff_notes" USING btree ("created_at");
  CREATE INDEX "staff_notes_rels_order_idx" ON "staff_notes_rels" USING btree ("order");
  CREATE INDEX "staff_notes_rels_parent_idx" ON "staff_notes_rels" USING btree ("parent_id");
  CREATE INDEX "staff_notes_rels_path_idx" ON "staff_notes_rels" USING btree ("path");
  CREATE INDEX "staff_notes_rels_users_id_idx" ON "staff_notes_rels" USING btree ("users_id");
  CREATE INDEX "staff_note_marks_note_idx" ON "staff_note_marks" USING btree ("note_id");
  CREATE INDEX "staff_note_marks_person_idx" ON "staff_note_marks" USING btree ("person_id");
  CREATE INDEX "staff_note_marks_day_idx" ON "staff_note_marks" USING btree ("day");
  CREATE INDEX "staff_note_marks_updated_at_idx" ON "staff_note_marks" USING btree ("updated_at");
  CREATE INDEX "staff_note_marks_created_at_idx" ON "staff_note_marks" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_staff_notes_fk" FOREIGN KEY ("staff_notes_id") REFERENCES "public"."staff_notes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_staff_note_marks_fk" FOREIGN KEY ("staff_note_marks_id") REFERENCES "public"."staff_note_marks"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_staff_notes_id_idx" ON "payload_locked_documents_rels" USING btree ("staff_notes_id");
  CREATE INDEX "payload_locked_documents_rels_staff_note_marks_id_idx" ON "payload_locked_documents_rels" USING btree ("staff_note_marks_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "staff_notes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "staff_notes_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "staff_note_marks" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "staff_notes" CASCADE;
  DROP TABLE "staff_notes_rels" CASCADE;
  DROP TABLE "staff_note_marks" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_staff_notes_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_staff_note_marks_fk";
  
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_users_keys";
  CREATE TYPE "public"."enum_users_keys" AS ENUM('today', 'prices', 'menu', 'journal', 'art', 'events', 'music', 'home', 'voices', 'surveys', 'games', 'reports', 'settings', 'staff');
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE "public"."enum_users_keys" USING "value"::"public"."enum_users_keys";
  DROP INDEX "payload_locked_documents_rels_staff_notes_id_idx";
  DROP INDEX "payload_locked_documents_rels_staff_note_marks_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "staff_notes_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "staff_note_marks_id";
  DROP TYPE "public"."enum_staff_notes_kind";
  DROP TYPE "public"."enum_staff_notes_repeat";`)
}
