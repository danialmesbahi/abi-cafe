import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "site_settings_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "site_settings_faq_locales" (
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_profiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL
  );
  
  ALTER TABLE "site_settings_locales" ADD COLUMN "about_story" varchar;
  ALTER TABLE "site_settings_faq" ADD CONSTRAINT "site_settings_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_faq_locales" ADD CONSTRAINT "site_settings_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_profiles" ADD CONSTRAINT "site_settings_profiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_faq_order_idx" ON "site_settings_faq" USING btree ("_order");
  CREATE INDEX "site_settings_faq_parent_id_idx" ON "site_settings_faq" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_faq_locales_locale_parent_id_unique" ON "site_settings_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_profiles_order_idx" ON "site_settings_profiles" USING btree ("_order");
  CREATE INDEX "site_settings_profiles_parent_id_idx" ON "site_settings_profiles" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_settings_faq" CASCADE;
  DROP TABLE "site_settings_faq_locales" CASCADE;
  DROP TABLE "site_settings_profiles" CASCADE;
  ALTER TABLE "site_settings_locales" DROP COLUMN "about_story";`)
}
