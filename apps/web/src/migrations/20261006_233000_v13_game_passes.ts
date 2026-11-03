import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_game_passes_status" AS ENUM('new', 'active', 'revoked');
  ALTER TYPE "public"."enum_users_keys" ADD VALUE 'games' BEFORE 'reports';
  CREATE TABLE "game_passes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"code_hash" varchar NOT NULL,
  	"code_sealed" varchar,
  	"batch" varchar,
  	"seat" numeric,
  	"issued_by_id" integer,
  	"status" "enum_game_passes_status" DEFAULT 'new' NOT NULL,
  	"activated_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"device_hash" varchar,
  	"guest_name" varchar,
  	"avatar" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "game_passes_id" integer;
  ALTER TABLE "game_passes" ADD CONSTRAINT "game_passes_issued_by_id_users_id_fk" FOREIGN KEY ("issued_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "game_passes_code_hash_idx" ON "game_passes" USING btree ("code_hash");
  CREATE INDEX "game_passes_batch_idx" ON "game_passes" USING btree ("batch");
  CREATE INDEX "game_passes_issued_by_idx" ON "game_passes" USING btree ("issued_by_id");
  CREATE INDEX "game_passes_status_idx" ON "game_passes" USING btree ("status");
  CREATE INDEX "game_passes_expires_at_idx" ON "game_passes" USING btree ("expires_at");
  CREATE INDEX "game_passes_updated_at_idx" ON "game_passes" USING btree ("updated_at");
  CREATE INDEX "game_passes_created_at_idx" ON "game_passes" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_game_passes_fk" FOREIGN KEY ("game_passes_id") REFERENCES "public"."game_passes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_game_passes_id_idx" ON "payload_locked_documents_rels" USING btree ("game_passes_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "game_passes" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "game_passes" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_game_passes_fk";
  
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_users_keys";
  CREATE TYPE "public"."enum_users_keys" AS ENUM('today', 'prices', 'menu', 'journal', 'art', 'events', 'music', 'home', 'voices', 'surveys', 'reports', 'settings', 'staff');
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE "public"."enum_users_keys" USING "value"::"public"."enum_users_keys";
  DROP INDEX "payload_locked_documents_rels_game_passes_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "game_passes_id";
  DROP TYPE "public"."enum_game_passes_status";`)
}
