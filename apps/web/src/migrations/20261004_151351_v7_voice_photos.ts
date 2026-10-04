import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "voice_photos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"public" boolean DEFAULT false,
  	"prefix" varchar DEFAULT 'voice-photos',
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
  	"focal_y" numeric,
  	"sizes_frame_url" varchar,
  	"sizes_frame_width" numeric,
  	"sizes_frame_height" numeric,
  	"sizes_frame_mime_type" varchar,
  	"sizes_frame_filesize" numeric,
  	"sizes_frame_filename" varchar
  );
  
  ALTER TABLE "voices" ADD COLUMN "photo_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "voice_photos_id" integer;
  CREATE INDEX "voice_photos_public_idx" ON "voice_photos" USING btree ("public");
  CREATE INDEX "voice_photos_updated_at_idx" ON "voice_photos" USING btree ("updated_at");
  CREATE INDEX "voice_photos_created_at_idx" ON "voice_photos" USING btree ("created_at");
  CREATE UNIQUE INDEX "voice_photos_filename_idx" ON "voice_photos" USING btree ("filename");
  CREATE INDEX "voice_photos_sizes_frame_sizes_frame_filename_idx" ON "voice_photos" USING btree ("sizes_frame_filename");
  ALTER TABLE "voices" ADD CONSTRAINT "voices_photo_id_voice_photos_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."voice_photos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_voice_photos_fk" FOREIGN KEY ("voice_photos_id") REFERENCES "public"."voice_photos"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "voices_photo_idx" ON "voices" USING btree ("photo_id");
  CREATE INDEX "payload_locked_documents_rels_voice_photos_id_idx" ON "payload_locked_documents_rels" USING btree ("voice_photos_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "voice_photos" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "voice_photos" CASCADE;
  ALTER TABLE "voices" DROP CONSTRAINT "voices_photo_id_voice_photos_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_voice_photos_fk";
  
  DROP INDEX "voices_photo_idx";
  DROP INDEX "payload_locked_documents_rels_voice_photos_id_idx";
  ALTER TABLE "voices" DROP COLUMN "photo_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "voice_photos_id";`)
}
