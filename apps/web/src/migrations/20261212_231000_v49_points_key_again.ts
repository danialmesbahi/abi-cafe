import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * v48 took the «امتیاز» key off for the online version that has no points room. When this
 * version (which has the room) runs, whoever holds «کارکنان» gets it back, as v30a first did.
 * v30a is already recorded as run online, so it would not do this again by itself.
 */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`
  INSERT INTO "users_keys" ("order", "parent_id", "value")
  SELECT COALESCE((SELECT MAX(k2."order") FROM "users_keys" k2 WHERE k2."parent_id" = k."parent_id"), 0) + 1, k."parent_id", 'points'
  FROM "users_keys" k
  WHERE k."value" = 'staff'
    AND NOT EXISTS (SELECT 1 FROM "users_keys" t WHERE t."parent_id" = k."parent_id" AND t."value" = 'points');`)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`DELETE FROM "users_keys" WHERE "value" = 'points';`)
}
