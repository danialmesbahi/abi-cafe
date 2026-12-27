import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * Guests sign in before they act: a survey answer and a call from a table now know whose card they
 * came from. Rows from before keep none; a deleted card leaves the row without a name.
 */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`
    ALTER TABLE "survey_responses" ADD COLUMN "member_id" integer;
    ALTER TABLE "table_calls" ADD COLUMN "member_id" integer;
    ALTER TABLE "survey_responses" ADD CONSTRAINT "survey_responses_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "table_calls" ADD CONSTRAINT "table_calls_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;
    CREATE INDEX "survey_responses_member_idx" ON "survey_responses" USING btree ("member_id");
    CREATE INDEX "table_calls_member_idx" ON "table_calls" USING btree ("member_id");
  `)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`
    DROP INDEX "survey_responses_member_idx";
    DROP INDEX "table_calls_member_idx";
    ALTER TABLE "survey_responses" DROP CONSTRAINT "survey_responses_member_id_members_id_fk";
    ALTER TABLE "table_calls" DROP CONSTRAINT "table_calls_member_id_members_id_fk";
    ALTER TABLE "survey_responses" DROP COLUMN "member_id";
    ALTER TABLE "table_calls" DROP COLUMN "member_id";
  `)
}
