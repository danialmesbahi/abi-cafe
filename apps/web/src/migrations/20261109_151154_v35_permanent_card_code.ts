import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { cardCodeKey, newCardCode, sealCardCode } from '../modules/members/cardCode'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "members" ADD COLUMN "code_key" varchar;
  CREATE UNIQUE INDEX "members_code_key_idx" ON "members" USING btree ("code_key");`)

  // every card that exists gets its permanent code; `code_secret` held the old minute-by-minute key
  const { rows } = await db.execute(sql`select id from members`)
  const used = new Set<string>()
  for (const row of rows) {
    let code = newCardCode()
    while (used.has(code)) code = newCardCode()
    used.add(code)
    await db.execute(sql`update members set code_key = ${cardCodeKey(code)}, code_secret = ${sealCardCode(code)} where id = ${row.id as number}`)
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "members_code_key_idx";
  ALTER TABLE "members" DROP COLUMN "code_key";`)
}
