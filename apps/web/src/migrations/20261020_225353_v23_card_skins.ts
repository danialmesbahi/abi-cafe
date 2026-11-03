import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_menu_categories_card_skin" AS ENUM('auto', 'house', 'clay', 'tile', 'ink', 'siniz', 'walnut', 'brass', 'saffron', 'turquoise', 'tv', 'fig', 'rose', 'paper', 'night');
  CREATE TYPE "public"."enum_menu_items_card_skin" AS ENUM('house', 'clay', 'tile', 'ink', 'siniz', 'walnut', 'brass', 'saffron', 'turquoise', 'tv', 'fig', 'rose', 'paper', 'night');
  ALTER TABLE "menu_categories" ADD COLUMN "card_skin" "enum_menu_categories_card_skin" DEFAULT 'auto';
  ALTER TABLE "menu_items" ADD COLUMN "card_skin" "enum_menu_items_card_skin";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "menu_categories" DROP COLUMN "card_skin";
  ALTER TABLE "menu_items" DROP COLUMN "card_skin";
  DROP TYPE "public"."enum_menu_categories_card_skin";
  DROP TYPE "public"."enum_menu_items_card_skin";`)
}
