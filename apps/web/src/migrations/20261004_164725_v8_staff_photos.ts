import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "staff_photos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"owner_id" integer,
  	"prefix" varchar DEFAULT 'staff-photos',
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
  	"sizes_face_url" varchar,
  	"sizes_face_width" numeric,
  	"sizes_face_height" numeric,
  	"sizes_face_mime_type" varchar,
  	"sizes_face_filesize" numeric,
  	"sizes_face_filename" varchar
  );
  
  ALTER TABLE "users" ADD COLUMN "photo_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "staff_photos_id" integer;
  ALTER TABLE "staff_photos" ADD CONSTRAINT "staff_photos_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "staff_photos_owner_idx" ON "staff_photos" USING btree ("owner_id");
  CREATE INDEX "staff_photos_updated_at_idx" ON "staff_photos" USING btree ("updated_at");
  CREATE INDEX "staff_photos_created_at_idx" ON "staff_photos" USING btree ("created_at");
  CREATE UNIQUE INDEX "staff_photos_filename_idx" ON "staff_photos" USING btree ("filename");
  CREATE INDEX "staff_photos_sizes_face_sizes_face_filename_idx" ON "staff_photos" USING btree ("sizes_face_filename");
  ALTER TABLE "users" ADD CONSTRAINT "users_photo_id_staff_photos_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."staff_photos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_staff_photos_fk" FOREIGN KEY ("staff_photos_id") REFERENCES "public"."staff_photos"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_photo_idx" ON "users" USING btree ("photo_id");
  CREATE INDEX "payload_locked_documents_rels_staff_photos_id_idx" ON "payload_locked_documents_rels" USING btree ("staff_photos_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "staff_photos" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "staff_photos" CASCADE;
  ALTER TABLE "users" DROP CONSTRAINT "users_photo_id_staff_photos_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_staff_photos_fk";
  
  DROP INDEX "users_photo_idx";
  DROP INDEX "payload_locked_documents_rels_staff_photos_id_idx";
  ALTER TABLE "users" DROP COLUMN "photo_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "staff_photos_id";`)
}
