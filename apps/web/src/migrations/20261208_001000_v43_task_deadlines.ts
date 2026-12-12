import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`ALTER TABLE "staff_notes"
    ADD COLUMN "due_day" varchar,
    ADD COLUMN "due_time" varchar;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`ALTER TABLE "staff_notes"
    DROP COLUMN "due_day",
    DROP COLUMN "due_time";`)
}
