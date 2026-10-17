import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_home_page_sections" ADD VALUE 'instagram' BEFORE 'journal';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DELETE FROM "home_page_sections" WHERE "value" = 'instagram';
  ALTER TABLE "home_page_sections" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_home_page_sections";
  CREATE TYPE "public"."enum_home_page_sections" AS ENUM('today', 'music', 'wall', 'phone', 'journal', 'visit');
  ALTER TABLE "home_page_sections" ALTER COLUMN "value" SET DATA TYPE "public"."enum_home_page_sections" USING "value"::"public"."enum_home_page_sections";`)
}
