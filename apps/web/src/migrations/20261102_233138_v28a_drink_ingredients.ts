import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// The smoothies' and mocktails' fruit in «در فنجان» (2026-11-03): mango, strawberry, mulberry, sour
// cherry, pineapple, pomegranate and the blue curaçao. Its own migration, before v28 uses them.

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'mango';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'strawberry';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'mulberry';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'sour-cherry';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'pineapple';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'pomegranate';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'curacao';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "menu_items_layers" ALTER COLUMN "ingredient" SET DATA TYPE text;
  DROP TYPE "public"."enum_menu_items_layers_ingredient";
  CREATE TYPE "public"."enum_menu_items_layers_ingredient" AS ENUM('espresso', 'water', 'milk', 'foam', 'chocolate', 'ice', 'icecream', 'cream', 'tea', 'herbal', 'syrup', 'juice', 'soda', 'distillate', 'matcha', 'spirulina', 'green-tea', 'hibiscus', 'borage', 'saffron', 'rosewater', 'lemon', 'mint', 'orange', 'watermelon', 'cantaloupe', 'banana', 'pistachio', 'honey', 'peanut', 'tahini');
  ALTER TABLE "menu_items_layers" ALTER COLUMN "ingredient" SET DATA TYPE "public"."enum_menu_items_layers_ingredient" USING "ingredient"::"public"."enum_menu_items_layers_ingredient";`)
}
