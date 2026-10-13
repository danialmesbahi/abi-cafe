import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * The new «کارها و یادداشت‌ها» key goes to whoever already holds «کارکنان» (the keeper), so the
 * manager finds the room at once. Its own migration: Postgres can't use an enum value in the
 * same transaction that added it (v16).
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  INSERT INTO "users_keys" ("order", "parent_id", "value")
  SELECT COALESCE((SELECT MAX(k2."order") FROM "users_keys" k2 WHERE k2."parent_id" = k."parent_id"), 0) + 1, k."parent_id", 'tasks'
  FROM "users_keys" k
  WHERE k."value" = 'staff'
    AND NOT EXISTS (SELECT 1 FROM "users_keys" t WHERE t."parent_id" = k."parent_id" AND t."value" = 'tasks');`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`DELETE FROM "users_keys" WHERE "value" = 'tasks';`)
}
