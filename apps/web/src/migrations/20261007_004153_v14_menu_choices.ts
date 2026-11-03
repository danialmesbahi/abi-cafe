import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "menu_items_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"menu_choices_id" integer
  );
  
  CREATE TABLE "menu_choices_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"extra" numeric,
  	"out_on" varchar
  );
  
  CREATE TABLE "menu_choices_options_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "menu_choices" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"sort_order" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "menu_choices_locales" (
  	"name" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "menu_choices_id" integer;
  ALTER TABLE "menu_items_rels" ADD CONSTRAINT "menu_items_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."menu_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "menu_items_rels" ADD CONSTRAINT "menu_items_rels_menu_choices_fk" FOREIGN KEY ("menu_choices_id") REFERENCES "public"."menu_choices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "menu_choices_options" ADD CONSTRAINT "menu_choices_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."menu_choices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "menu_choices_options_locales" ADD CONSTRAINT "menu_choices_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."menu_choices_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "menu_choices_locales" ADD CONSTRAINT "menu_choices_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."menu_choices"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "menu_items_rels_order_idx" ON "menu_items_rels" USING btree ("order");
  CREATE INDEX "menu_items_rels_parent_idx" ON "menu_items_rels" USING btree ("parent_id");
  CREATE INDEX "menu_items_rels_path_idx" ON "menu_items_rels" USING btree ("path");
  CREATE INDEX "menu_items_rels_menu_choices_id_idx" ON "menu_items_rels" USING btree ("menu_choices_id");
  CREATE INDEX "menu_choices_options_order_idx" ON "menu_choices_options" USING btree ("_order");
  CREATE INDEX "menu_choices_options_parent_id_idx" ON "menu_choices_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "menu_choices_options_locales_locale_parent_id_unique" ON "menu_choices_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "menu_choices_updated_at_idx" ON "menu_choices" USING btree ("updated_at");
  CREATE INDEX "menu_choices_created_at_idx" ON "menu_choices" USING btree ("created_at");
  CREATE UNIQUE INDEX "menu_choices_locales_locale_parent_id_unique" ON "menu_choices_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_menu_choices_fk" FOREIGN KEY ("menu_choices_id") REFERENCES "public"."menu_choices"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_menu_choices_id_idx" ON "payload_locked_documents_rels" USING btree ("menu_choices_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "menu_items_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "menu_choices_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "menu_choices_options_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "menu_choices" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "menu_choices_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "menu_items_rels" CASCADE;
  DROP TABLE "menu_choices_options" CASCADE;
  DROP TABLE "menu_choices_options_locales" CASCADE;
  DROP TABLE "menu_choices" CASCADE;
  DROP TABLE "menu_choices_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_menu_choices_fk";
  
  DROP INDEX "payload_locked_documents_rels_menu_choices_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "menu_choices_id";`)
}
