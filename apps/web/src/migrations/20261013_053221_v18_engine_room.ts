import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_engine_log_event" AS ENUM('enter', 'fail', 'locked', 'switch', 'leave');
  CREATE TABLE "engine_log" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"event" "enum_engine_log_event" NOT NULL,
  	"who" varchar,
  	"section" varchar,
  	"side" varchar,
  	"before" varchar,
  	"after" varchar,
  	"device" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "engine_room" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"modes" jsonb DEFAULT '{"guest":{"journal":"off"},"counter":{"journal":"off"}}'::jsonb,
  	"last_step" numeric DEFAULT 0,
  	"fails" numeric DEFAULT 0,
  	"locked_until" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "engine_log_id" integer;
  CREATE INDEX "engine_log_event_idx" ON "engine_log" USING btree ("event");
  CREATE INDEX "engine_log_updated_at_idx" ON "engine_log" USING btree ("updated_at");
  CREATE INDEX "engine_log_created_at_idx" ON "engine_log" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_engine_log_fk" FOREIGN KEY ("engine_log_id") REFERENCES "public"."engine_log"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_engine_log_id_idx" ON "payload_locked_documents_rels" USING btree ("engine_log_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "engine_log" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engine_room" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "engine_log" CASCADE;
  DROP TABLE "engine_room" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_engine_log_fk";
  
  DROP INDEX "payload_locked_documents_rels_engine_log_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "engine_log_id";
  DROP TYPE "public"."enum_engine_log_event";`)
}
