import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/** The new «دفتر مهمان‌ها» key goes to whoever already holds «کارکنان» (the keeper), as «امتیاز» did in v30a. */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`
  INSERT INTO "users_keys" ("order", "parent_id", "value")
  SELECT COALESCE((SELECT MAX(k2."order") FROM "users_keys" k2 WHERE k2."parent_id" = k."parent_id"), 0) + 1, k."parent_id", 'guests'
  FROM "users_keys" k
  WHERE k."value" = 'staff'
    AND NOT EXISTS (SELECT 1 FROM "users_keys" t WHERE t."parent_id" = k."parent_id" AND t."value" = 'guests');`)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`DELETE FROM "users_keys" WHERE "value" = 'guests';`)
}
