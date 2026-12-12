#!/usr/bin/env bash
# One disposable PostgreSQL instance. A free loopback port, random account and memory-only data.
set -euo pipefail
cd "$(dirname "$0")/../.."
export POSTGRES_PASSWORD="$(node -p "require('crypto').randomBytes(24).toString('hex')")"
container=$(docker run --rm -d --label abi.test=staff-shifts --tmpfs /var/lib/postgresql/data -e POSTGRES_PASSWORD \
  -e POSTGRES_USER=shift_test -e POSTGRES_DB=shift_test -p 127.0.0.1::5432 postgres:16-alpine)
trap 'docker stop "$container" >/dev/null' EXIT
port=$(docker port "$container" 5432/tcp | cut -d: -f2)
export DATABASE_URL="postgresql://shift_test:$POSTGRES_PASSWORD@127.0.0.1:$port/shift_test"
export PAYLOAD_SECRET="$(node -p "require('crypto').randomBytes(32).toString('hex')")"
export ABI_SHIFT_TEST_CONTAINER="$container" S3_BUCKET='' SKIP_DB_MIGRATIONS=true
bin=../../node_modules/.bin
"$bin/vitest" run --config tests/shifts/vitest.config.mts tests/shifts/data.test.ts
"$bin/vitest" run --config tests/shifts/vitest.config.mts tests/shifts/attendance.test.ts
