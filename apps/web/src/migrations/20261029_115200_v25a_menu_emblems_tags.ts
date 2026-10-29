import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// The kitchen joins the menu (2026-10-29): stamps for breakfast, plates and salads, matcha and
// spirulina in the cup, and «تخم‌مرغ» and «بی‌گوشت» on food. Its own migration, before v25 uses them.

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_menu_categories_emblem" ADD VALUE 'pan';
  ALTER TYPE "public"."enum_menu_categories_emblem" ADD VALUE 'plate';
  ALTER TYPE "public"."enum_menu_categories_emblem" ADD VALUE 'bowl';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'matcha';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'spirulina';
  ALTER TYPE "public"."enum_menu_items_tags" ADD VALUE 'egg';
  ALTER TYPE "public"."enum_menu_items_tags" ADD VALUE 'vegetarian';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "menu_categories" ALTER COLUMN "emblem" SET DATA TYPE text;
  ALTER TABLE "menu_categories" ALTER COLUMN "emblem" SET DEFAULT 'cup'::text;
  DROP TYPE "public"."enum_menu_categories_emblem";
  CREATE TYPE "public"."enum_menu_categories_emblem" AS ENUM('cup', 'iced', 'estekan', 'pot', 'bottle', 'cake', 'sandwich', 'dhow', 'whaleshark', 'palm');
  ALTER TABLE "menu_categories" ALTER COLUMN "emblem" SET DEFAULT 'cup'::"public"."enum_menu_categories_emblem";
  ALTER TABLE "menu_categories" ALTER COLUMN "emblem" SET DATA TYPE "public"."enum_menu_categories_emblem" USING "emblem"::"public"."enum_menu_categories_emblem";
  ALTER TABLE "menu_items_layers" ALTER COLUMN "ingredient" SET DATA TYPE text;
  DROP TYPE "public"."enum_menu_items_layers_ingredient";
  CREATE TYPE "public"."enum_menu_items_layers_ingredient" AS ENUM('espresso', 'water', 'milk', 'foam', 'chocolate', 'ice', 'icecream', 'cream', 'tea', 'herbal', 'syrup', 'juice', 'soda', 'distillate');
  ALTER TABLE "menu_items_layers" ALTER COLUMN "ingredient" SET DATA TYPE "public"."enum_menu_items_layers_ingredient" USING "ingredient"::"public"."enum_menu_items_layers_ingredient";
  ALTER TABLE "menu_items_tags" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_menu_items_tags";
  CREATE TYPE "public"."enum_menu_items_tags" AS ENUM('hot', 'cold', 'caffeine-free', 'dairy', 'nuts', 'gluten', 'vegan', 'local');
  ALTER TABLE "menu_items_tags" ALTER COLUMN "value" SET DATA TYPE "public"."enum_menu_items_tags" USING "value"::"public"."enum_menu_items_tags";`)
}
