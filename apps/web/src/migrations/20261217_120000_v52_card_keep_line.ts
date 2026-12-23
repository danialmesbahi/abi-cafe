import { sql, type MigrateUpArgs, type MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * «قواعد کارت آبی» gets a keep line: the points that hold a rank, as a percent of the line that
 * opens it. 100 (the default, and every existing row) keeps today's rule: the same line both ways.
 */
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`ALTER TABLE "card_rules" ADD COLUMN IF NOT EXISTS "keep_percent" numeric DEFAULT 100 NOT NULL;`)
}

export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`ALTER TABLE "card_rules" DROP COLUMN IF EXISTS "keep_percent";`)
}
