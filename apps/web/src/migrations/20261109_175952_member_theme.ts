import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_members_theme" AS ENUM('system', 'light', 'dark');
  ALTER TABLE "members" ADD COLUMN "theme" "enum_members_theme" DEFAULT 'system';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "members" DROP COLUMN "theme";
  DROP TYPE "public"."enum_members_theme";`)
}
