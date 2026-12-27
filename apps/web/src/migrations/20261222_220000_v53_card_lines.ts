import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * «قواعد کارت آبی»: the proposed league lines move to what a guest of the café really spends in
 * 1405 (one صدف still for every 10,000 toman): مد 200، توفان 500، عمق 1,200 in the 90-day window.
 * Only the column defaults move: a saved row keeps its numbers (no live data is changed here);
 * the manager moves them in «قواعد کارت آبی».
 */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`
    ALTER TABLE "card_rules" ALTER COLUMN "madd_at" SET DEFAULT 200;
    ALTER TABLE "card_rules" ALTER COLUMN "toofan_at" SET DEFAULT 500;
    ALTER TABLE "card_rules" ALTER COLUMN "omgh_at" SET DEFAULT 1200;
  `)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`
    ALTER TABLE "card_rules" ALTER COLUMN "madd_at" SET DEFAULT 100;
    ALTER TABLE "card_rules" ALTER COLUMN "toofan_at" SET DEFAULT 300;
    ALTER TABLE "card_rules" ALTER COLUMN "omgh_at" SET DEFAULT 800;
  `)
}
