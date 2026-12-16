import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * Payload 3.97 indexes the parent of every translated-text row (`*_locales._parent_id`). Every page
 * that reads a menu item, a post or a setting joins on it. Indexes only: no row is touched.
 */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`CREATE INDEX IF NOT EXISTS "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "authors_locales_parent_id_idx" ON "authors_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "home_page_locales_parent_id_idx" ON "home_page_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "journal_categories_locales_parent_id_idx" ON "journal_categories_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "menu_categories_locales_parent_id_idx" ON "menu_categories_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "menu_categories_notes_locales_parent_id_idx" ON "menu_categories_notes_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "menu_choices_locales_parent_id_idx" ON "menu_choices_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "menu_choices_options_locales_parent_id_idx" ON "menu_choices_options_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "menu_items_ingredients_locales_parent_id_idx" ON "menu_items_ingredients_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "menu_items_locales_parent_id_idx" ON "menu_items_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "menu_items_variants_locales_parent_id_idx" ON "menu_items_variants_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "site_settings_faq_locales_parent_id_idx" ON "site_settings_faq_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "surveys_blocks_mood_locales_parent_id_idx" ON "surveys_blocks_mood_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "surveys_blocks_multiple_locales_parent_id_idx" ON "surveys_blocks_multiple_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "surveys_blocks_multiple_options_locales_parent_id_idx" ON "surveys_blocks_multiple_options_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "surveys_blocks_rating_locales_parent_id_idx" ON "surveys_blocks_rating_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "surveys_blocks_scale_locales_parent_id_idx" ON "surveys_blocks_scale_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "surveys_blocks_single_locales_parent_id_idx" ON "surveys_blocks_single_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "surveys_blocks_single_options_locales_parent_id_idx" ON "surveys_blocks_single_options_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "surveys_blocks_text_locales_parent_id_idx" ON "surveys_blocks_text_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "surveys_blocks_voice_locales_parent_id_idx" ON "surveys_blocks_voice_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "surveys_locales_parent_id_idx" ON "surveys_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "tags_locales_parent_id_idx" ON "tags_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "tracks_locales_parent_id_idx" ON "tracks_locales" USING btree ("_parent_id");`)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`DROP INDEX IF EXISTS "_posts_v_locales_parent_id_idx";
  DROP INDEX IF EXISTS "authors_locales_parent_id_idx";
  DROP INDEX IF EXISTS "home_page_locales_parent_id_idx";
  DROP INDEX IF EXISTS "journal_categories_locales_parent_id_idx";
  DROP INDEX IF EXISTS "media_locales_parent_id_idx";
  DROP INDEX IF EXISTS "menu_categories_locales_parent_id_idx";
  DROP INDEX IF EXISTS "menu_categories_notes_locales_parent_id_idx";
  DROP INDEX IF EXISTS "menu_choices_locales_parent_id_idx";
  DROP INDEX IF EXISTS "menu_choices_options_locales_parent_id_idx";
  DROP INDEX IF EXISTS "menu_items_ingredients_locales_parent_id_idx";
  DROP INDEX IF EXISTS "menu_items_locales_parent_id_idx";
  DROP INDEX IF EXISTS "menu_items_variants_locales_parent_id_idx";
  DROP INDEX IF EXISTS "posts_locales_parent_id_idx";
  DROP INDEX IF EXISTS "site_settings_faq_locales_parent_id_idx";
  DROP INDEX IF EXISTS "site_settings_locales_parent_id_idx";
  DROP INDEX IF EXISTS "surveys_blocks_mood_locales_parent_id_idx";
  DROP INDEX IF EXISTS "surveys_blocks_multiple_locales_parent_id_idx";
  DROP INDEX IF EXISTS "surveys_blocks_multiple_options_locales_parent_id_idx";
  DROP INDEX IF EXISTS "surveys_blocks_rating_locales_parent_id_idx";
  DROP INDEX IF EXISTS "surveys_blocks_scale_locales_parent_id_idx";
  DROP INDEX IF EXISTS "surveys_blocks_single_locales_parent_id_idx";
  DROP INDEX IF EXISTS "surveys_blocks_single_options_locales_parent_id_idx";
  DROP INDEX IF EXISTS "surveys_blocks_text_locales_parent_id_idx";
  DROP INDEX IF EXISTS "surveys_blocks_voice_locales_parent_id_idx";
  DROP INDEX IF EXISTS "surveys_locales_parent_id_idx";
  DROP INDEX IF EXISTS "tags_locales_parent_id_idx";
  DROP INDEX IF EXISTS "tracks_locales_parent_id_idx";`)
}
