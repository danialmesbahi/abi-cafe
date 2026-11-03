import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Each drink's own colour in «در فنجان» (2026-10-31): green tea, hibiscus, borage, saffron, rose
// water, lemon, mint, the juices and the shakes' flavours. Its own migration, before v26 uses them.

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'green-tea';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'hibiscus';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'borage';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'saffron';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'rosewater';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'lemon';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'mint';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'orange';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'watermelon';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'cantaloupe';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'banana';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'pistachio';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'honey';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'peanut';
  ALTER TYPE "public"."enum_menu_items_layers_ingredient" ADD VALUE 'tahini';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "menu_items_layers" ALTER COLUMN "ingredient" SET DATA TYPE text;
  DROP TYPE "public"."enum_menu_items_layers_ingredient";
  CREATE TYPE "public"."enum_menu_items_layers_ingredient" AS ENUM('espresso', 'water', 'milk', 'foam', 'chocolate', 'ice', 'icecream', 'cream', 'tea', 'herbal', 'syrup', 'juice', 'soda', 'distillate', 'matcha', 'spirulina');
  ALTER TABLE "menu_items_layers" ALTER COLUMN "ingredient" SET DATA TYPE "public"."enum_menu_items_layers_ingredient" USING "ingredient"::"public"."enum_menu_items_layers_ingredient";`)
}
