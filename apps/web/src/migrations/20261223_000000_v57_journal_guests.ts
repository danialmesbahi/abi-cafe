import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * The journal opens to guests: a guestbook under each story (journal_notes), likes and a shelf
 * (journal_marks), stories sent by guests (posts.member, guest_state…), and what search and answer
 * engines read (key points, sources). A story can be pinned as the lead and its guestbook closed.
 * The journal no longer starts switched off (the engine room's default); a saved switch stays as it is.
 */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`
  CREATE TYPE "public"."enum_posts_guest_state" AS ENUM('waiting', 'returned', 'accepted');
  CREATE TYPE "public"."enum__posts_v_version_guest_state" AS ENUM('waiting', 'returned', 'accepted');
  CREATE TYPE "public"."enum_journal_notes_status" AS ENUM('pending', 'approved', 'rejected');
  CREATE TYPE "public"."enum_journal_marks_kind" AS ENUM('like', 'save');

  CREATE TABLE "posts_key_points" ("_order" integer NOT NULL, "_parent_id" integer NOT NULL, "id" varchar PRIMARY KEY NOT NULL, "text" varchar);
  CREATE TABLE "posts_sources" ("_order" integer NOT NULL, "_parent_id" integer NOT NULL, "id" varchar PRIMARY KEY NOT NULL, "title" varchar, "url" varchar);
  CREATE TABLE "_posts_v_version_key_points" ("_order" integer NOT NULL, "_parent_id" integer NOT NULL, "id" serial PRIMARY KEY NOT NULL, "text" varchar, "_uuid" varchar);
  CREATE TABLE "_posts_v_version_sources" ("_order" integer NOT NULL, "_parent_id" integer NOT NULL, "id" serial PRIMARY KEY NOT NULL, "title" varchar, "url" varchar, "_uuid" varchar);
  CREATE TABLE "journal_notes" (
    "id" serial PRIMARY KEY NOT NULL,
    "body" varchar NOT NULL,
    "status" "enum_journal_notes_status" DEFAULT 'pending' NOT NULL,
    "post_id" integer,
    "parent_id" integer,
    "member_id" integer,
    "by_cafe" boolean DEFAULT false,
    "moderated_by_id" integer,
    "moderated_at" timestamp(3) with time zone,
    "ip_hash" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  CREATE TABLE "journal_marks" (
    "id" serial PRIMARY KEY NOT NULL,
    "kind" "enum_journal_marks_kind" NOT NULL,
    "post_id" integer,
    "member_id" integer,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  ALTER TABLE "posts"
    ADD COLUMN "pinned" boolean DEFAULT false,
    ADD COLUMN "notes_open" boolean DEFAULT true,
    ADD COLUMN "member_id" integer,
    ADD COLUMN "guest_state" "enum_posts_guest_state",
    ADD COLUMN "guest_note" varchar,
    ADD COLUMN "guest_at" timestamp(3) with time zone;
  ALTER TABLE "_posts_v"
    ADD COLUMN "version_pinned" boolean DEFAULT false,
    ADD COLUMN "version_notes_open" boolean DEFAULT true,
    ADD COLUMN "version_member_id" integer,
    ADD COLUMN "version_guest_state" "enum__posts_v_version_guest_state",
    ADD COLUMN "version_guest_note" varchar,
    ADD COLUMN "version_guest_at" timestamp(3) with time zone;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "journal_notes_id" integer, ADD COLUMN "journal_marks_id" integer;
  ALTER TABLE "engine_room" ALTER COLUMN "modes" SET DEFAULT '{"guest":{},"counter":{}}'::jsonb;

  ALTER TABLE "posts_key_points" ADD CONSTRAINT "posts_key_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade;
  ALTER TABLE "posts_sources" ADD CONSTRAINT "posts_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade;
  ALTER TABLE "_posts_v_version_key_points" ADD CONSTRAINT "_posts_v_version_key_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade;
  ALTER TABLE "_posts_v_version_sources" ADD CONSTRAINT "_posts_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_member_id_members_id_fk" FOREIGN KEY ("version_member_id") REFERENCES "public"."members"("id") ON DELETE set null;
  ALTER TABLE "journal_notes" ADD CONSTRAINT "journal_notes_post_id_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."posts"("id") ON DELETE set null;
  ALTER TABLE "journal_notes" ADD CONSTRAINT "journal_notes_parent_id_journal_notes_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."journal_notes"("id") ON DELETE set null;
  ALTER TABLE "journal_notes" ADD CONSTRAINT "journal_notes_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null;
  ALTER TABLE "journal_notes" ADD CONSTRAINT "journal_notes_moderated_by_id_users_id_fk" FOREIGN KEY ("moderated_by_id") REFERENCES "public"."users"("id") ON DELETE set null;
  ALTER TABLE "journal_marks" ADD CONSTRAINT "journal_marks_post_id_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."posts"("id") ON DELETE set null;
  ALTER TABLE "journal_marks" ADD CONSTRAINT "journal_marks_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_journal_notes_fk" FOREIGN KEY ("journal_notes_id") REFERENCES "public"."journal_notes"("id") ON DELETE cascade;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_journal_marks_fk" FOREIGN KEY ("journal_marks_id") REFERENCES "public"."journal_marks"("id") ON DELETE cascade;

  CREATE INDEX "posts_key_points_order_idx" ON "posts_key_points" ("_order");
  CREATE INDEX "posts_key_points_parent_id_idx" ON "posts_key_points" ("_parent_id");
  CREATE INDEX "posts_sources_order_idx" ON "posts_sources" ("_order");
  CREATE INDEX "posts_sources_parent_id_idx" ON "posts_sources" ("_parent_id");
  CREATE INDEX "_posts_v_version_key_points_order_idx" ON "_posts_v_version_key_points" ("_order");
  CREATE INDEX "_posts_v_version_key_points_parent_id_idx" ON "_posts_v_version_key_points" ("_parent_id");
  CREATE INDEX "_posts_v_version_sources_order_idx" ON "_posts_v_version_sources" ("_order");
  CREATE INDEX "_posts_v_version_sources_parent_id_idx" ON "_posts_v_version_sources" ("_parent_id");
  CREATE INDEX "posts_pinned_idx" ON "posts" ("pinned");
  CREATE INDEX "posts_member_idx" ON "posts" ("member_id");
  CREATE INDEX "posts_guest_state_idx" ON "posts" ("guest_state");
  CREATE INDEX "_posts_v_version_version_pinned_idx" ON "_posts_v" ("version_pinned");
  CREATE INDEX "_posts_v_version_version_member_idx" ON "_posts_v" ("version_member_id");
  CREATE INDEX "_posts_v_version_version_guest_state_idx" ON "_posts_v" ("version_guest_state");
  CREATE INDEX "journal_notes_status_idx" ON "journal_notes" ("status");
  CREATE INDEX "journal_notes_post_idx" ON "journal_notes" ("post_id");
  CREATE INDEX "journal_notes_parent_idx" ON "journal_notes" ("parent_id");
  CREATE INDEX "journal_notes_member_idx" ON "journal_notes" ("member_id");
  CREATE INDEX "journal_notes_moderated_by_idx" ON "journal_notes" ("moderated_by_id");
  CREATE INDEX "journal_notes_ip_hash_idx" ON "journal_notes" ("ip_hash");
  CREATE INDEX "journal_notes_updated_at_idx" ON "journal_notes" ("updated_at");
  CREATE INDEX "journal_notes_created_at_idx" ON "journal_notes" ("created_at");
  CREATE INDEX "journal_marks_kind_idx" ON "journal_marks" ("kind");
  CREATE INDEX "journal_marks_post_idx" ON "journal_marks" ("post_id");
  CREATE INDEX "journal_marks_member_idx" ON "journal_marks" ("member_id");
  CREATE INDEX "journal_marks_updated_at_idx" ON "journal_marks" ("updated_at");
  CREATE INDEX "journal_marks_created_at_idx" ON "journal_marks" ("created_at");
  CREATE UNIQUE INDEX "member_post_kind_idx" ON "journal_marks" ("member_id", "post_id", "kind");
  CREATE INDEX "payload_locked_documents_rels_journal_notes_id_idx" ON "payload_locked_documents_rels" ("journal_notes_id");
  CREATE INDEX "payload_locked_documents_rels_journal_marks_id_idx" ON "payload_locked_documents_rels" ("journal_marks_id");`)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`
  ALTER TABLE "engine_room" ALTER COLUMN "modes" SET DEFAULT '{"guest":{"journal":"off"},"counter":{"journal":"off"}}'::jsonb;
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "journal_notes_id", DROP COLUMN "journal_marks_id";
  DROP TABLE "journal_marks", "journal_notes", "posts_key_points", "posts_sources", "_posts_v_version_key_points", "_posts_v_version_sources" CASCADE;
  ALTER TABLE "posts" DROP COLUMN "pinned", DROP COLUMN "notes_open", DROP COLUMN "member_id", DROP COLUMN "guest_state", DROP COLUMN "guest_note", DROP COLUMN "guest_at";
  ALTER TABLE "_posts_v" DROP COLUMN "version_pinned", DROP COLUMN "version_notes_open", DROP COLUMN "version_member_id", DROP COLUMN "version_guest_state", DROP COLUMN "version_guest_note", DROP COLUMN "version_guest_at";
  DROP TYPE "public"."enum_posts_guest_state";
  DROP TYPE "public"."enum__posts_v_version_guest_state";
  DROP TYPE "public"."enum_journal_notes_status";
  DROP TYPE "public"."enum_journal_marks_kind";`)
}
