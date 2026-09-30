import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_tracks_tone" AS ENUM('sky', 'cream', 'navy', 'red', 'palm', 'sand');
  ALTER TYPE "public"."enum_analytics_events_name" ADD VALUE 'music_play' BEFORE 'article_read';
  CREATE TABLE "tracks" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"sleeve_id" integer,
  	"tone" "enum_tracks_tone" DEFAULT 'sky',
  	"order" numeric DEFAULT 10,
  	"published" boolean DEFAULT true,
  	"prefix" varchar DEFAULT 'tracks',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "tracks_locales" (
  	"title" varchar NOT NULL,
  	"artist" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "tracks_id" integer;
  ALTER TABLE "tracks" ADD CONSTRAINT "tracks_sleeve_id_media_id_fk" FOREIGN KEY ("sleeve_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tracks_locales" ADD CONSTRAINT "tracks_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tracks"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "tracks_sleeve_idx" ON "tracks" USING btree ("sleeve_id");
  CREATE INDEX "tracks_updated_at_idx" ON "tracks" USING btree ("updated_at");
  CREATE INDEX "tracks_created_at_idx" ON "tracks" USING btree ("created_at");
  CREATE UNIQUE INDEX "tracks_filename_idx" ON "tracks" USING btree ("filename");
  CREATE UNIQUE INDEX "tracks_locales_locale_parent_id_unique" ON "tracks_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tracks_fk" FOREIGN KEY ("tracks_id") REFERENCES "public"."tracks"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_tracks_id_idx" ON "payload_locked_documents_rels" USING btree ("tracks_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "tracks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tracks_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "tracks" CASCADE;
  DROP TABLE "tracks_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_tracks_fk";
  
  ALTER TABLE "analytics_events" ALTER COLUMN "name" SET DATA TYPE text;
  DROP TYPE "public"."enum_analytics_events_name";
  CREATE TYPE "public"."enum_analytics_events_name" AS ENUM('page_view', 'qr_open', 'menu_category_view', 'menu_item_open', 'menu_search', 'survey_start', 'survey_complete', 'voice_record_start', 'voice_submit', 'voice_play', 'article_read', 'nav_click');
  ALTER TABLE "analytics_events" ALTER COLUMN "name" SET DATA TYPE "public"."enum_analytics_events_name" USING "name"::"public"."enum_analytics_events_name";
  DROP INDEX "payload_locked_documents_rels_tracks_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "tracks_id";
  DROP TYPE "public"."enum_tracks_tone";`)
}
