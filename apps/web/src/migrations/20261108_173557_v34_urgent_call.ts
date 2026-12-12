import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_table_calls_reason" ADD VALUE 'urgent';
  ALTER TYPE "public"."enum_call_duties_reason" ADD VALUE 'urgent';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "table_calls" ALTER COLUMN "reason" SET DATA TYPE text;
  DROP TYPE "public"."enum_table_calls_reason";
  CREATE TYPE "public"."enum_table_calls_reason" AS ENUM('order', 'bill', 'water', 'other');
  ALTER TABLE "table_calls" ALTER COLUMN "reason" SET DATA TYPE "public"."enum_table_calls_reason" USING "reason"::"public"."enum_table_calls_reason";
  ALTER TABLE "call_duties" ALTER COLUMN "reason" SET DATA TYPE text;
  DROP TYPE "public"."enum_call_duties_reason";
  CREATE TYPE "public"."enum_call_duties_reason" AS ENUM('order', 'bill', 'water', 'other');
  ALTER TABLE "call_duties" ALTER COLUMN "reason" SET DATA TYPE "public"."enum_call_duties_reason" USING "reason"::"public"."enum_call_duties_reason";`)
}
