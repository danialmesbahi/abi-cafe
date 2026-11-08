import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_member_print_requests_status" AS ENUM('open', 'done');
  CREATE TABLE "member_print_requests" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"member_id" integer NOT NULL,
  	"status" "enum_member_print_requests_status" DEFAULT 'open' NOT NULL,
  	"done_by_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "voices" ADD COLUMN "member_id" integer;
  ALTER TABLE "game_passes" ADD COLUMN "member_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "member_print_requests_id" integer;
  ALTER TABLE "member_print_requests" ADD CONSTRAINT "member_print_requests_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "member_print_requests" ADD CONSTRAINT "member_print_requests_done_by_id_users_id_fk" FOREIGN KEY ("done_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "member_print_requests_member_idx" ON "member_print_requests" USING btree ("member_id");
  CREATE INDEX "member_print_requests_status_idx" ON "member_print_requests" USING btree ("status");
  CREATE INDEX "member_print_requests_done_by_idx" ON "member_print_requests" USING btree ("done_by_id");
  CREATE INDEX "member_print_requests_updated_at_idx" ON "member_print_requests" USING btree ("updated_at");
  CREATE INDEX "member_print_requests_created_at_idx" ON "member_print_requests" USING btree ("created_at");
  ALTER TABLE "voices" ADD CONSTRAINT "voices_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "game_passes" ADD CONSTRAINT "game_passes_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_member_print_requests_fk" FOREIGN KEY ("member_print_requests_id") REFERENCES "public"."member_print_requests"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "voices_member_idx" ON "voices" USING btree ("member_id");
  CREATE INDEX "game_passes_member_idx" ON "game_passes" USING btree ("member_id");
  CREATE INDEX "payload_locked_documents_rels_member_print_requests_id_idx" ON "payload_locked_documents_rels" USING btree ("member_print_requests_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "member_print_requests" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "member_print_requests" CASCADE;
  ALTER TABLE "voices" DROP CONSTRAINT "voices_member_id_members_id_fk";
  
  ALTER TABLE "game_passes" DROP CONSTRAINT "game_passes_member_id_members_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_member_print_requests_fk";
  
  DROP INDEX "voices_member_idx";
  DROP INDEX "game_passes_member_idx";
  DROP INDEX "payload_locked_documents_rels_member_print_requests_id_idx";
  ALTER TABLE "voices" DROP COLUMN "member_id";
  ALTER TABLE "game_passes" DROP COLUMN "member_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "member_print_requests_id";
  DROP TYPE "public"."enum_member_print_requests_status";`)
}
