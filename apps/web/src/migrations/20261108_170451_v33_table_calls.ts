import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_table_calls_reason" AS ENUM('order', 'bill', 'water', 'other');
  CREATE TYPE "public"."enum_table_calls_status" AS ENUM('open', 'coming', 'canceled');
  CREATE TYPE "public"."enum_call_duties_reason" AS ENUM('order', 'bill', 'water', 'other');
  CREATE TABLE "table_calls" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"table_id" integer NOT NULL,
  	"table_name" varchar NOT NULL,
  	"reason" "enum_table_calls_reason" NOT NULL,
  	"status" "enum_table_calls_status" DEFAULT 'open' NOT NULL,
  	"acked_by_id" integer,
  	"acked_name" varchar,
  	"acked_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "call_duties" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"reason" "enum_call_duties_reason" NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "call_duties_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "table_calls_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "call_duties_id" integer;
  ALTER TABLE "table_calls" ADD CONSTRAINT "table_calls_table_id_cafe_tables_id_fk" FOREIGN KEY ("table_id") REFERENCES "public"."cafe_tables"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "table_calls" ADD CONSTRAINT "table_calls_acked_by_id_users_id_fk" FOREIGN KEY ("acked_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "call_duties_rels" ADD CONSTRAINT "call_duties_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."call_duties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "call_duties_rels" ADD CONSTRAINT "call_duties_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "table_calls_table_idx" ON "table_calls" USING btree ("table_id");
  CREATE INDEX "table_calls_status_idx" ON "table_calls" USING btree ("status");
  CREATE INDEX "table_calls_acked_by_idx" ON "table_calls" USING btree ("acked_by_id");
  CREATE INDEX "table_calls_updated_at_idx" ON "table_calls" USING btree ("updated_at");
  CREATE INDEX "table_calls_created_at_idx" ON "table_calls" USING btree ("created_at");
  CREATE UNIQUE INDEX "call_duties_reason_idx" ON "call_duties" USING btree ("reason");
  CREATE INDEX "call_duties_updated_at_idx" ON "call_duties" USING btree ("updated_at");
  CREATE INDEX "call_duties_created_at_idx" ON "call_duties" USING btree ("created_at");
  CREATE INDEX "call_duties_rels_order_idx" ON "call_duties_rels" USING btree ("order");
  CREATE INDEX "call_duties_rels_parent_idx" ON "call_duties_rels" USING btree ("parent_id");
  CREATE INDEX "call_duties_rels_path_idx" ON "call_duties_rels" USING btree ("path");
  CREATE INDEX "call_duties_rels_users_id_idx" ON "call_duties_rels" USING btree ("users_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_table_calls_fk" FOREIGN KEY ("table_calls_id") REFERENCES "public"."table_calls"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_call_duties_fk" FOREIGN KEY ("call_duties_id") REFERENCES "public"."call_duties"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_table_calls_id_idx" ON "payload_locked_documents_rels" USING btree ("table_calls_id");
  CREATE INDEX "payload_locked_documents_rels_call_duties_id_idx" ON "payload_locked_documents_rels" USING btree ("call_duties_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "table_calls" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "call_duties" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "call_duties_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "table_calls" CASCADE;
  DROP TABLE "call_duties" CASCADE;
  DROP TABLE "call_duties_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_table_calls_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_call_duties_fk";
  
  DROP INDEX "payload_locked_documents_rels_table_calls_id_idx";
  DROP INDEX "payload_locked_documents_rels_call_duties_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "table_calls_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "call_duties_id";
  DROP TYPE "public"."enum_table_calls_reason";
  DROP TYPE "public"."enum_table_calls_status";
  DROP TYPE "public"."enum_call_duties_reason";`)
}
