import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// The site's Instagram is the café's main page, @abicafebar (Dani, 2026-10-18); the gallery's
// own page stays @abicafeart on Instagram. A handle still on the old default moves with it;
// anything else a manager typed is left alone.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ALTER COLUMN "instagram" SET DEFAULT 'abicafebar';
  UPDATE "site_settings" SET "instagram" = 'abicafebar' WHERE "instagram" IS NULL OR lower(trim(both '@ ' from "instagram")) = 'abicafeart';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ALTER COLUMN "instagram" SET DEFAULT 'abicafeart';
  UPDATE "site_settings" SET "instagram" = 'abicafeart' WHERE "instagram" = 'abicafebar';`)
}
