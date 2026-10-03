import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_home_page_sections" AS ENUM('today', 'music', 'wall', 'phone', 'journal', 'visit');
  CREATE TABLE "home_page_sections" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_home_page_sections",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  ALTER TABLE "home_page_sections" ADD CONSTRAINT "home_page_sections_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_page_sections_order_idx" ON "home_page_sections" USING btree ("order");
  CREATE INDEX "home_page_sections_parent_idx" ON "home_page_sections" USING btree ("parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_page_sections" CASCADE;
  DROP TYPE "public"."enum_home_page_sections";`)
}
