import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_page_locales" ALTER COLUMN "counter_title" SET DEFAULT 'امروز این‌ها را بچش';
  -- the section speaks to guests now, not to the staff: the old default title goes too
  UPDATE "home_page_locales" SET "counter_title" = 'امروز این‌ها را بچش' WHERE "counter_title" = 'امروز پشت پیشخوان';
  ALTER TABLE "menu_items" ADD COLUMN "seasonal" boolean;
  ALTER TABLE "menu_items" ADD COLUMN "season_start" varchar;
  ALTER TABLE "menu_items" ADD COLUMN "season_end" varchar;
  ALTER TABLE "menu_items_locales" ADD COLUMN "season_label" varchar;
  ALTER TABLE "menu_items_locales" ADD COLUMN "season_note" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_page_locales" ALTER COLUMN "counter_title" SET DEFAULT 'امروز پشت پیشخوان';
  UPDATE "home_page_locales" SET "counter_title" = 'امروز پشت پیشخوان' WHERE "counter_title" = 'امروز این‌ها را بچش';
  ALTER TABLE "menu_items" DROP COLUMN "seasonal";
  ALTER TABLE "menu_items" DROP COLUMN "season_start";
  ALTER TABLE "menu_items" DROP COLUMN "season_end";
  ALTER TABLE "menu_items_locales" DROP COLUMN "season_label";
  ALTER TABLE "menu_items_locales" DROP COLUMN "season_note";`)
}
