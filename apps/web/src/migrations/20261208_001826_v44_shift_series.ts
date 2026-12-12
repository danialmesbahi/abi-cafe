import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`
    ALTER TABLE "staff_shifts" ADD COLUMN "series" varchar;
    ALTER TABLE "staff_shifts" ADD COLUMN "series_baseline" varchar;
    ALTER TABLE "staff_shifts" ADD COLUMN "cancelled" boolean DEFAULT false NOT NULL;
    CREATE INDEX "staff_shifts_series_idx" ON "staff_shifts" USING btree ("series");
  `)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`
    -- The previous schema represents cancelled occurrences by their absence.
    DELETE FROM "staff_shifts" WHERE "cancelled" IS TRUE;
    DROP INDEX "staff_shifts_series_idx";
    ALTER TABLE "staff_shifts" DROP COLUMN "series";
    ALTER TABLE "staff_shifts" DROP COLUMN "series_baseline";
    ALTER TABLE "staff_shifts" DROP COLUMN "cancelled";
  `)
}
