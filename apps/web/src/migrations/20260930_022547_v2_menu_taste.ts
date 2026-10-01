import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_menu_items_layers_ingredient" AS ENUM('espresso', 'water', 'milk', 'foam', 'chocolate', 'ice', 'icecream', 'cream', 'tea', 'herbal', 'syrup', 'juice', 'soda', 'distillate');
  ALTER TYPE "public"."enum_analytics_events_name" ADD VALUE 'menu_tray_add' BEFORE 'survey_start';
  ALTER TYPE "public"."enum_analytics_events_name" ADD VALUE 'menu_flavor_map' BEFORE 'survey_start';
  CREATE TABLE "menu_items_layers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"ingredient" "enum_menu_items_layers_ingredient" NOT NULL,
  	"share" numeric NOT NULL
  );
  
  ALTER TABLE "menu_items" ADD COLUMN "strength" numeric;
  ALTER TABLE "menu_items" ADD COLUMN "sweetness" numeric;
  ALTER TABLE "menu_items_layers" ADD CONSTRAINT "menu_items_layers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."menu_items"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "menu_items_layers_order_idx" ON "menu_items_layers" USING btree ("_order");
  CREATE INDEX "menu_items_layers_parent_id_idx" ON "menu_items_layers" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "menu_items_layers" CASCADE;
  ALTER TABLE "analytics_events" ALTER COLUMN "name" SET DATA TYPE text;
  DROP TYPE "public"."enum_analytics_events_name";
  CREATE TYPE "public"."enum_analytics_events_name" AS ENUM('page_view', 'qr_open', 'menu_category_view', 'menu_item_open', 'menu_search', 'survey_start', 'survey_complete', 'voice_record_start', 'voice_submit', 'voice_play', 'music_play', 'article_read', 'nav_click');
  ALTER TABLE "analytics_events" ALTER COLUMN "name" SET DATA TYPE "public"."enum_analytics_events_name" USING "name"::"public"."enum_analytics_events_name";
  ALTER TABLE "menu_items" DROP COLUMN "strength";
  ALTER TABLE "menu_items" DROP COLUMN "sweetness";
  DROP TYPE "public"."enum_menu_items_layers_ingredient";`)
}
