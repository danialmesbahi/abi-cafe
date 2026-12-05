import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`ALTER TYPE "public"."enum_users_keys" ADD VALUE 'clock-code' BEFORE 'shifts';
CREATE TABLE "shift_coverage" (
	"id" serial PRIMARY KEY NOT NULL,
	"signature" varchar NOT NULL,
	"role" varchar NOT NULL,
	"from" varchar NOT NULL,
	"until" varchar NOT NULL,
	"weekdays" numeric NOT NULL,
	"count" numeric NOT NULL,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX "shift_coverage_signature_idx" ON "shift_coverage" USING btree ("signature");
CREATE INDEX "shift_coverage_updated_at_idx" ON "shift_coverage" USING btree ("updated_at");
CREATE INDEX "shift_coverage_created_at_idx" ON "shift_coverage" USING btree ("created_at");`)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`DROP TABLE shift_coverage;
  DELETE FROM "users_keys" WHERE "value" = 'clock-code';
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE text;
  -- Older installations have different pre-existing key rings. Preserve the actual enum.
  DO $restore$
  DECLARE prior_values text;
  BEGIN
    SELECT string_agg(quote_literal(enumlabel), ', ' ORDER BY enumsortorder) INTO prior_values
      FROM pg_enum WHERE enumtypid = 'public.enum_users_keys'::regtype AND enumlabel <> 'clock-code';
    DROP TYPE public.enum_users_keys;
    EXECUTE 'CREATE TYPE public.enum_users_keys AS ENUM (' || prior_values || ')';
  END $restore$;
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE "public"."enum_users_keys" USING "value"::"public"."enum_users_keys";`)
}
