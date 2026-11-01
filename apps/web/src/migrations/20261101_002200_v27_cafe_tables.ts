import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_cafe_tables_status" AS ENUM('active', 'paused', 'blocked');
  ALTER TYPE "public"."enum_users_keys" ADD VALUE 'tables' BEFORE 'games';
  CREATE TABLE "cafe_tables" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"code" varchar NOT NULL,
  	"status" "enum_cafe_tables_status" DEFAULT 'active' NOT NULL,
  	"blocked_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "cafe_tables_id" integer;
  CREATE UNIQUE INDEX "cafe_tables_code_idx" ON "cafe_tables" USING btree ("code");
  CREATE INDEX "cafe_tables_status_idx" ON "cafe_tables" USING btree ("status");
  CREATE INDEX "cafe_tables_updated_at_idx" ON "cafe_tables" USING btree ("updated_at");
  CREATE INDEX "cafe_tables_created_at_idx" ON "cafe_tables" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_cafe_tables_fk" FOREIGN KEY ("cafe_tables_id") REFERENCES "public"."cafe_tables"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_cafe_tables_id_idx" ON "payload_locked_documents_rels" USING btree ("cafe_tables_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "cafe_tables" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "cafe_tables" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_cafe_tables_fk";
  
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE text;
  DROP TYPE "public"."enum_users_keys";
  CREATE TYPE "public"."enum_users_keys" AS ENUM('today', 'prices', 'menu', 'journal', 'art', 'events', 'music', 'home', 'voices', 'surveys', 'games', 'reports', 'settings', 'tasks', 'staff');
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE "public"."enum_users_keys" USING "value"::"public"."enum_users_keys";
  DROP INDEX "payload_locked_documents_rels_cafe_tables_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "cafe_tables_id";
  DROP TYPE "public"."enum_cafe_tables_status";`)
}
