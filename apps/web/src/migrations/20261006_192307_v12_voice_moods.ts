import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_voices_mood" ADD VALUE 'love';
  ALTER TYPE "public"."enum_voices_mood" ADD VALUE 'grateful';
  ALTER TYPE "public"."enum_voices_mood" ADD VALUE 'hopeful';
  ALTER TYPE "public"."enum_voices_mood" ADD VALUE 'amazed';
  ALTER TYPE "public"."enum_voices_mood" ADD VALUE 'thoughtful';
  ALTER TYPE "public"."enum_voices_mood" ADD VALUE 'sad';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "voices" ALTER COLUMN "mood" SET DATA TYPE text;
  UPDATE "voices" SET "mood" = 'calm' WHERE "mood" NOT IN ('calm', 'joy', 'nostalgic', 'inspired', 'tender', 'playful');
  DROP TYPE "public"."enum_voices_mood";
  CREATE TYPE "public"."enum_voices_mood" AS ENUM('calm', 'joy', 'nostalgic', 'inspired', 'tender', 'playful');
  ALTER TABLE "voices" ALTER COLUMN "mood" SET DATA TYPE "public"."enum_voices_mood" USING "mood"::"public"."enum_voices_mood";`)
}
