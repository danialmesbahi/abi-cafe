import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_keys" AS ENUM('today', 'prices', 'menu', 'journal', 'art', 'events', 'music', 'home', 'voices', 'surveys', 'reports', 'settings', 'staff');
  CREATE TYPE "public"."enum_users_tag_ink" AS ENUM('sky', 'cream', 'vermilion', 'tile', 'saffron', 'palm');
  CREATE TABLE "users_keys" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_keys",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  ALTER TABLE "users" ALTER COLUMN "email" DROP NOT NULL;
  ALTER TABLE "users" ADD COLUMN "title" varchar;
  ALTER TABLE "users" ADD COLUMN "tag_ink" "enum_users_tag_ink" DEFAULT 'sky';
  ALTER TABLE "users" ADD COLUMN "active" boolean DEFAULT true;
  ALTER TABLE "users" ADD COLUMN "must_change_password" boolean DEFAULT false;
  ALTER TABLE "users" ADD COLUMN "username" varchar;
  ALTER TABLE "users_keys" ADD CONSTRAINT "users_keys_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_keys_order_idx" ON "users_keys" USING btree ("order");
  CREATE INDEX "users_keys_parent_idx" ON "users_keys" USING btree ("parent_id");
  CREATE UNIQUE INDEX "users_username_idx" ON "users" USING btree ("username");`)

  // Data: v1 roles become explicit keys (same mapping as LEGACY_ROLE_KEYS in modules/identity/keys.ts),
  // and every existing account gets a username derived from its email.
  await db.execute(sql`
  WITH all_keys AS (
    SELECT ARRAY['today','prices','menu','journal','art','events','music','home','voices','surveys','reports','settings','staff'] AS ordered
  ), granted AS (
    SELECT DISTINCT r.parent_id, k
    FROM "users_roles" r
    CROSS JOIN LATERAL unnest(CASE r.value::text
      WHEN 'admin' THEN (SELECT ordered FROM all_keys)
      WHEN 'editor' THEN ARRAY['today','prices','menu','journal','art','events','music','home','surveys']
      WHEN 'moderator' THEN ARRAY['voices','surveys']
      ELSE ARRAY[]::text[] END) AS k
  )
  INSERT INTO "users_keys" ("order", "parent_id", "value")
  SELECT row_number() OVER (PARTITION BY g.parent_id ORDER BY array_position((SELECT ordered FROM all_keys), g.k)), g.parent_id, g.k::"enum_users_keys"
  FROM granted g;
  DELETE FROM "users_roles" WHERE "parent_id" IN (SELECT DISTINCT "parent_id" FROM "users_keys");

  WITH base AS (
    SELECT id, NULLIF(lower(regexp_replace(split_part(email, '@', 1), '[^a-zA-Z0-9._-]', '', 'g')), '') AS name
    FROM "users" WHERE "username" IS NULL AND "email" IS NOT NULL
  ), ranked AS (
    SELECT id, name, row_number() OVER (PARTITION BY name ORDER BY id) AS n FROM base WHERE name IS NOT NULL
  )
  UPDATE "users" u SET "username" = CASE WHEN r.n = 1 AND NOT EXISTS (SELECT 1 FROM "users" o WHERE o."username" = r.name) THEN r.name ELSE r.name || '-' || u.id END
  FROM ranked r WHERE u.id = r.id;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "users_keys" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "users_keys" CASCADE;
  DROP INDEX "users_username_idx";
  ALTER TABLE "users" ALTER COLUMN "email" SET NOT NULL;
  ALTER TABLE "users" DROP COLUMN "title";
  ALTER TABLE "users" DROP COLUMN "tag_ink";
  ALTER TABLE "users" DROP COLUMN "active";
  ALTER TABLE "users" DROP COLUMN "must_change_password";
  ALTER TABLE "users" DROP COLUMN "username";
  DROP TYPE "public"."enum_users_keys";
  DROP TYPE "public"."enum_users_tag_ink";`)
}
