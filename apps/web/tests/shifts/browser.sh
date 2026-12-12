#!/usr/bin/env bash
# One isolated database and one loopback web server for this test run.
set -euo pipefail
cd "$(dirname "$0")/../.."
bin="$PWD/../../node_modules/.bin"
export POSTGRES_PASSWORD="$(node -p "require('crypto').randomBytes(24).toString('hex')")"
id=$(docker run --rm -d --label abi.test=staff-shifts --tmpfs /var/lib/postgresql/data -e POSTGRES_PASSWORD \
  -e POSTGRES_USER=shift_test -e POSTGRES_DB=shift_test -p 127.0.0.1::5432 postgres:16-alpine)
trap 'docker stop "$id" >/dev/null' EXIT
dbPort=$(docker port "$id" 5432/tcp | cut -d: -f2)
export ABI_SHIFT_TEST_CONTAINER="$id" DATABASE_URL="postgresql://shift_test:$POSTGRES_PASSWORD@127.0.0.1:$dbPort/shift_test"
export PAYLOAD_SECRET="$(node -p "require('crypto').randomBytes(32).toString('hex')")"
export ABI_SHIFT_TEST_PASSWORD="$(node -p "require('crypto').randomBytes(24).toString('hex')")"
port=$(node -e "const s=require('net').createServer();s.listen(0,'127.0.0.1',()=>{console.log(s.address().port);s.close()})")
export NEXT_PUBLIC_SITE_URL="http://127.0.0.1:$port" ABI_SHIFT_SUITE=1
export ABI_SHIFT_EPOCH="$(docker inspect --format '{{.Created}}' "$id")"
export NEXT_TELEMETRY_DISABLED=1 S3_BUCKET='' SKIP_DB_MIGRATIONS=true
"$bin/tsx" tests/shifts/browser-seed.ts
export PAYLOAD_MIGRATING=true
"$bin/playwright" test -c tests/shifts/playwright.config.ts "$@"
