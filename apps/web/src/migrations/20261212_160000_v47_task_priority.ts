import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/** «فوری»: a task or note can rise to the top of everyone's list. Every existing one stays «عادی». */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`CREATE TYPE "public"."enum_staff_notes_priority" AS ENUM('normal', 'urgent');
  ALTER TABLE "staff_notes" ADD COLUMN "priority" "enum_staff_notes_priority" DEFAULT 'normal';
  CREATE INDEX "staff_notes_priority_idx" ON "staff_notes" USING btree ("priority");`)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`DROP INDEX IF EXISTS "staff_notes_priority_idx";
  ALTER TABLE "staff_notes" DROP COLUMN "priority";
  DROP TYPE "public"."enum_staff_notes_priority";`)
}
