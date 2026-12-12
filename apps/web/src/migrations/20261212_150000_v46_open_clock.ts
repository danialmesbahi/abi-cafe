import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * «ورود و خروج» no longer needs the cashier's rotating code: a punch counts on the phone's location
 * alone. The «کد حضور صندوق» key goes, from every key ring and from the key enum (whose other values
 * differ between installations, so they are read back rather than listed).
 */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`DELETE FROM "users_keys" WHERE "value" = 'clock-code';
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE text;
  DO $drop$
  DECLARE kept text;
  BEGIN
    SELECT string_agg(quote_literal(enumlabel), ', ' ORDER BY enumsortorder) INTO kept
      FROM pg_enum WHERE enumtypid = 'public.enum_users_keys'::regtype AND enumlabel <> 'clock-code';
    DROP TYPE public.enum_users_keys;
    EXECUTE 'CREATE TYPE public.enum_users_keys AS ENUM (' || kept || ')';
  END $drop$;
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE "public"."enum_users_keys" USING "value"::"public"."enum_users_keys";`)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`ALTER TYPE "public"."enum_users_keys" ADD VALUE IF NOT EXISTS 'clock-code' BEFORE 'shifts';`)
}
