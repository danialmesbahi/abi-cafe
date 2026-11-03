import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_analytics_events_name" ADD VALUE 'voice_seen' BEFORE 'music_play';
  ALTER TYPE "public"."enum_analytics_events_name" ADD VALUE 'voice_reach' BEFORE 'music_play';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "analytics_events" ALTER COLUMN "name" SET DATA TYPE text;
  DROP TYPE "public"."enum_analytics_events_name";
  CREATE TYPE "public"."enum_analytics_events_name" AS ENUM('page_view', 'qr_open', 'menu_category_view', 'menu_item_open', 'menu_search', 'menu_tray_add', 'menu_flavor_map', 'survey_start', 'survey_complete', 'voice_record_start', 'voice_submit', 'voice_play', 'music_play', 'article_read', 'nav_click', 'web_vital', 'client_error', 'not_found', 'server_error');
  ALTER TABLE "analytics_events" ALTER COLUMN "name" SET DATA TYPE "public"."enum_analytics_events_name" USING "name"::"public"."enum_analytics_events_name";`)
}
