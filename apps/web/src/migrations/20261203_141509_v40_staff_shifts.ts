import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_users_keys" ADD VALUE 'shifts' BEFORE 'tasks';
  CREATE TABLE "staff_shifts" (
    "id" serial PRIMARY KEY NOT NULL,
    "person_id" integer,
    "revision" numeric DEFAULT 1 NOT NULL,
    "start" varchar NOT NULL,
    "end" varchar NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "staff_absences" (
    "id" serial PRIMARY KEY NOT NULL,
    "person_id" integer,
    "revision" numeric DEFAULT 1 NOT NULL,
    "start" varchar NOT NULL,
    "end" varchar NOT NULL,
    "reason" varchar NOT NULL,
    "rejected" boolean DEFAULT false NOT NULL,
    "decision" jsonb,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "staff_shifts_segments" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "start" varchar NOT NULL,
    "end" varchar NOT NULL
  );

  ALTER TABLE "staff_shifts" ADD CONSTRAINT "staff_shifts_person_id_users_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "staff_absences" ADD CONSTRAINT "staff_absences_person_id_users_id_fk" FOREIGN KEY ("person_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "staff_shifts_segments" ADD CONSTRAINT "staff_shifts_segments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."staff_shifts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "staff_shifts_person_idx" ON "staff_shifts" USING btree ("person_id");
  CREATE INDEX "staff_shifts_start_idx" ON "staff_shifts" USING btree ("start");
  CREATE INDEX "staff_shifts_end_idx" ON "staff_shifts" USING btree ("end");
  CREATE INDEX "staff_shifts_updated_at_idx" ON "staff_shifts" USING btree ("updated_at");
  CREATE INDEX "staff_shifts_created_at_idx" ON "staff_shifts" USING btree ("created_at");
  CREATE INDEX "person_start_idx" ON "staff_shifts" USING btree ("person_id","start");
  CREATE INDEX "staff_absences_person_idx" ON "staff_absences" USING btree ("person_id");
  CREATE INDEX "staff_absences_start_idx" ON "staff_absences" USING btree ("start");
  CREATE INDEX "staff_absences_end_idx" ON "staff_absences" USING btree ("end");
  CREATE INDEX "staff_absences_updated_at_idx" ON "staff_absences" USING btree ("updated_at");
  CREATE INDEX "staff_absences_created_at_idx" ON "staff_absences" USING btree ("created_at");
  CREATE INDEX "person_start_1_idx" ON "staff_absences" USING btree ("person_id","start");
  CREATE INDEX "staff_shifts_segments_order_idx" ON "staff_shifts_segments" USING btree ("_order");
  CREATE INDEX "staff_shifts_segments_parent_id_idx" ON "staff_shifts_segments" USING btree ("_parent_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "staff_shifts" CASCADE;
  DROP TABLE "staff_absences" CASCADE;
  DROP TABLE "staff_shifts_segments" CASCADE;
  DELETE FROM "users_keys" WHERE "value" = 'shifts';
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE text;
  -- Older installations have different pre-existing key rings. Preserve the actual enum.
  DO $restore$
  DECLARE prior_values text;
  BEGIN
    SELECT string_agg(quote_literal(enumlabel), ', ' ORDER BY enumsortorder) INTO prior_values
      FROM pg_enum WHERE enumtypid = 'public.enum_users_keys'::regtype AND enumlabel <> 'shifts';
    DROP TYPE public.enum_users_keys;
    EXECUTE 'CREATE TYPE public.enum_users_keys AS ENUM (' || prior_values || ')';
  END $restore$;
  ALTER TABLE "users_keys" ALTER COLUMN "value" SET DATA TYPE "public"."enum_users_keys" USING "value"::"public"."enum_users_keys";`)
}
