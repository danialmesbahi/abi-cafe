import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  CREATE TYPE "public"."enum_staff_notes_mode" AS ENUM('individual', 'race');
  CREATE TYPE "public"."enum_users_task_shifts" AS ENUM('morning', 'evening', 'night');
  CREATE TABLE "users_task_shifts" (
	"order" integer NOT NULL,
	"parent_id" integer NOT NULL,
	"value" "enum_users_task_shifts",
	"id" serial PRIMARY KEY NOT NULL
);

  ALTER TABLE "staff_notes" ADD COLUMN "mode" "enum_staff_notes_mode" DEFAULT 'individual' NOT NULL;
  ALTER TABLE "staff_notes" ADD COLUMN "points" numeric DEFAULT 0 NOT NULL;
  ALTER TABLE "staff_notes" ALTER COLUMN "points" SET DEFAULT 1;
  ALTER TABLE "staff_note_marks" ADD COLUMN "awarded_points" numeric;
  ALTER TABLE "staff_note_marks" ADD COLUMN "race_slot" varchar;
  ALTER TABLE "users_task_shifts" ADD CONSTRAINT "users_task_shifts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_task_shifts_order_idx" ON "users_task_shifts" USING btree ("order");
  CREATE INDEX "users_task_shifts_parent_idx" ON "users_task_shifts" USING btree ("parent_id");
  CREATE INDEX "staff_note_marks_done_at_idx" ON "staff_note_marks" USING btree ("done_at");
  CREATE UNIQUE INDEX "staff_note_marks_race_slot_idx" ON "staff_note_marks" USING btree ("race_slot");
  -- Older clients could insert duplicate marks on a simultaneous seen / done.
  -- Keep the latest edited state (including an undo) and the earliest recorded view.
  WITH marks AS (
    SELECT id, seen_at,
           first_value(id) OVER recent AS keeper,
           min(seen_at) OVER (PARTITION BY note_id, person_id, day) AS first_seen
      FROM staff_note_marks WHERE note_id IS NOT NULL AND person_id IS NOT NULL
    WINDOW recent AS (PARTITION BY note_id, person_id, day ORDER BY updated_at DESC, id DESC)
  ), merge_views AS (
    UPDATE staff_note_marks m SET seen_at = d.first_seen
      FROM marks d WHERE m.id = d.id AND d.id = d.keeper AND m.seen_at IS DISTINCT FROM d.first_seen
  )
  DELETE FROM staff_note_marks m USING marks d WHERE m.id = d.id AND d.id <> d.keeper;

  UPDATE staff_note_marks m SET awarded_points = 0 FROM staff_notes n
    WHERE m.note_id = n.id AND n.kind = 'task' AND m.done_at IS NOT NULL;
  CREATE UNIQUE INDEX "note_person_day_idx" ON "staff_note_marks" USING btree ("note_id","person_id","day");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "users_task_shifts" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "users_task_shifts" CASCADE;
  DROP INDEX "staff_note_marks_done_at_idx";
  DROP INDEX "staff_note_marks_race_slot_idx";
  DROP INDEX "note_person_day_idx";
  ALTER TABLE "staff_notes" DROP COLUMN "mode";
  ALTER TABLE "staff_notes" DROP COLUMN "points";
  ALTER TABLE "staff_note_marks" DROP COLUMN "awarded_points";
  ALTER TABLE "staff_note_marks" DROP COLUMN "race_slot";
  DROP TYPE "public"."enum_staff_notes_mode";
  DROP TYPE "public"."enum_users_task_shifts";
  `)
}
