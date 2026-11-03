import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_members_status" AS ENUM('active', 'blocked');
  CREATE TABLE "members" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"phone_key" varchar NOT NULL,
  	"phone_sealed" varchar NOT NULL,
  	"phone_masked" varchar,
  	"name" varchar,
  	"avatar" varchar DEFAULT 'cappuccino',
  	"photo_id" integer,
  	"status" "enum_members_status" DEFAULT 'active' NOT NULL,
  	"consent_at" timestamp(3) with time zone,
  	"consent_version" varchar,
  	"marketing_opt_in" boolean DEFAULT false,
  	"last_seen_at" timestamp(3) with time zone,
  	"staff_note" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "member_sessions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"member_id" integer NOT NULL,
  	"secret_hash" varchar NOT NULL,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"last_seen_at" timestamp(3) with time zone,
  	"device" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "member_codes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"phone_key" varchar NOT NULL,
  	"code_hash" varchar NOT NULL,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"tries" numeric DEFAULT 0,
  	"used" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "member_photos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"prefix" varchar DEFAULT 'member-photos',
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
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "members_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "member_sessions_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "member_codes_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "member_photos_id" integer;
  ALTER TABLE "members" ADD CONSTRAINT "members_photo_id_member_photos_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."member_photos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "member_sessions" ADD CONSTRAINT "member_sessions_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "members_phone_key_idx" ON "members" USING btree ("phone_key");
  CREATE INDEX "members_photo_idx" ON "members" USING btree ("photo_id");
  CREATE INDEX "members_status_idx" ON "members" USING btree ("status");
  CREATE INDEX "members_last_seen_at_idx" ON "members" USING btree ("last_seen_at");
  CREATE INDEX "members_updated_at_idx" ON "members" USING btree ("updated_at");
  CREATE INDEX "members_created_at_idx" ON "members" USING btree ("created_at");
  CREATE INDEX "member_sessions_member_idx" ON "member_sessions" USING btree ("member_id");
  CREATE INDEX "member_sessions_expires_at_idx" ON "member_sessions" USING btree ("expires_at");
  CREATE INDEX "member_sessions_updated_at_idx" ON "member_sessions" USING btree ("updated_at");
  CREATE INDEX "member_sessions_created_at_idx" ON "member_sessions" USING btree ("created_at");
  CREATE INDEX "member_codes_phone_key_idx" ON "member_codes" USING btree ("phone_key");
  CREATE INDEX "member_codes_updated_at_idx" ON "member_codes" USING btree ("updated_at");
  CREATE INDEX "member_codes_created_at_idx" ON "member_codes" USING btree ("created_at");
  CREATE INDEX "member_photos_updated_at_idx" ON "member_photos" USING btree ("updated_at");
  CREATE INDEX "member_photos_created_at_idx" ON "member_photos" USING btree ("created_at");
  CREATE UNIQUE INDEX "member_photos_filename_idx" ON "member_photos" USING btree ("filename");
  CREATE INDEX "member_photos_sizes_face_sizes_face_filename_idx" ON "member_photos" USING btree ("sizes_face_filename");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_members_fk" FOREIGN KEY ("members_id") REFERENCES "public"."members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_member_sessions_fk" FOREIGN KEY ("member_sessions_id") REFERENCES "public"."member_sessions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_member_codes_fk" FOREIGN KEY ("member_codes_id") REFERENCES "public"."member_codes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_member_photos_fk" FOREIGN KEY ("member_photos_id") REFERENCES "public"."member_photos"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_members_id_idx" ON "payload_locked_documents_rels" USING btree ("members_id");
  CREATE INDEX "payload_locked_documents_rels_member_sessions_id_idx" ON "payload_locked_documents_rels" USING btree ("member_sessions_id");
  CREATE INDEX "payload_locked_documents_rels_member_codes_id_idx" ON "payload_locked_documents_rels" USING btree ("member_codes_id");
  CREATE INDEX "payload_locked_documents_rels_member_photos_id_idx" ON "payload_locked_documents_rels" USING btree ("member_photos_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "members" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "member_sessions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "member_codes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "member_photos" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "members" CASCADE;
  DROP TABLE "member_sessions" CASCADE;
  DROP TABLE "member_codes" CASCADE;
  DROP TABLE "member_photos" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_members_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_member_sessions_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_member_codes_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_member_photos_fk";
  
  DROP INDEX "payload_locked_documents_rels_members_id_idx";
  DROP INDEX "payload_locked_documents_rels_member_sessions_id_idx";
  DROP INDEX "payload_locked_documents_rels_member_codes_id_idx";
  DROP INDEX "payload_locked_documents_rels_member_photos_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "members_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "member_sessions_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "member_codes_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "member_photos_id";
  DROP TYPE "public"."enum_members_status";`)
}
