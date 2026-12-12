import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * On 2026-12-12 an unreleased build ran its migrations on the online database before it was taken
 * back, and gave every «کارکنان» holder dev's «امتیاز» (points) key. This version has no such key,
 * so a key ring carrying it fails validation and the person can't be edited. Take the key off; the
 * enum value can stay. dev gives it back in its own later migration when the points room ships.
 * (Compared as text: a database that never had the value would reject it as an enum literal.)
 */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`DELETE FROM "users_keys" WHERE "value"::text = 'points';`)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`DO $back$
  BEGIN
    IF EXISTS (SELECT 1 FROM pg_enum WHERE enumtypid = 'public.enum_users_keys'::regtype AND enumlabel = 'points') THEN
      INSERT INTO "users_keys" ("order", "parent_id", "value")
      SELECT COALESCE((SELECT MAX(k2."order") FROM "users_keys" k2 WHERE k2."parent_id" = k."parent_id"), 0) + 1, k."parent_id", 'points'
      FROM "users_keys" k
      WHERE k."value" = 'staff'
        AND NOT EXISTS (SELECT 1 FROM "users_keys" t WHERE t."parent_id" = k."parent_id" AND t."value"::text = 'points');
    END IF;
  END $back$;`)
}
