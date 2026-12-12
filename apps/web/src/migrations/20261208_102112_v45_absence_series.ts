import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`
    ALTER TABLE "staff_absences" ADD COLUMN "series" varchar;
    ALTER TABLE "staff_absences" ADD COLUMN "series_exception" boolean DEFAULT false NOT NULL;
    ALTER TABLE "staff_absences" ADD COLUMN "cancelled" boolean DEFAULT false NOT NULL;
    CREATE INDEX "staff_absences_series_idx" ON "staff_absences" USING btree ("series");
  `)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`
    -- Removing the cancellation flag must not restore stopped unavailability.
    DELETE FROM "staff_absences" WHERE "cancelled" IS TRUE;
    DROP INDEX "staff_absences_series_idx";
    ALTER TABLE "staff_absences" DROP COLUMN "series";
    ALTER TABLE "staff_absences" DROP COLUMN "series_exception";
    ALTER TABLE "staff_absences" DROP COLUMN "cancelled";
  `)
}
