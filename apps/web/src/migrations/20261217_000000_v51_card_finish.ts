import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * «کارت آبی», finished: a gift or manual correction carries a short note the guest reads in their
 * history; each rank gets perks and a one-time gift written in «قواعد کارت آبی»; a card keeps which
 * rank gifts it was already handed. Every existing row starts empty.
 */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`ALTER TABLE "member_points" ADD COLUMN IF NOT EXISTS "note" varchar;
  ALTER TABLE "card_rules" ADD COLUMN IF NOT EXISTS "perks" jsonb;
  ALTER TABLE "members" ADD COLUMN IF NOT EXISTS "rank_gifts" jsonb;`)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`ALTER TABLE "member_points" DROP COLUMN IF EXISTS "note";
  ALTER TABLE "card_rules" DROP COLUMN IF EXISTS "perks";
  ALTER TABLE "members" DROP COLUMN IF EXISTS "rank_gifts";`)
}
