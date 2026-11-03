import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_menu_categories_meal" AS ENUM('always', 'breakfast', 'lunch', 'dinner');
  ALTER TABLE "menu_categories" ADD COLUMN "meal" "enum_menu_categories_meal" DEFAULT 'always' NOT NULL;
  ALTER TABLE "menu_categories" ADD COLUMN "served_from" varchar;
  ALTER TABLE "menu_categories" ADD COLUMN "served_to" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "menu_categories" DROP COLUMN "meal";
  ALTER TABLE "menu_categories" DROP COLUMN "served_from";
  ALTER TABLE "menu_categories" DROP COLUMN "served_to";
  DROP TYPE "public"."enum_menu_categories_meal";`)
}
