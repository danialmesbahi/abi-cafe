#!/usr/bin/env bash
# From the repo root: bash apps/web/tests/tasks/run.sh [data|browser|all]
# Use PostgreSQL binaries on PATH (or PG_BINDIR), or a disposable Docker database.
set -euo pipefail
cd "$(dirname "$0")/../.."
suite=${1:-all}
case "$suite" in data|browser|all) ;; *) exit 2 ;; esac
if [[ -n ${PG_BINDIR:-} ]]; then export PATH="$PG_BINDIR:$PATH"; fi
if [[ "$suite" == all ]]; then
  bash tests/tasks/run.sh data
  exec bash tests/tasks/run.sh browser
fi
mkdir -p .next
work=$(mktemp -d "$PWD/.next/tasks-qa.XXXXXX")
container=
cleanup() {
  if [[ -n "$container" ]]; then
    docker stop "$container" >/dev/null || return 1
  fi
  if [[ -f "$work/db/postmaster.pid" ]]; then
    pg_ctl -D "$work/db" -m fast -w stop >/dev/null || return 1
  fi
  rm -rf "$work"
}
trap cleanup EXIT
trap 'exit 130' INT TERM
export ABI_TASK_QA_DIR="$work"
export ABI_TASK_QA_CONTAINER=
if command -v initdb >/dev/null && command -v pg_ctl >/dev/null; then
  initdb -D "$work/db" -U task_qa --no-locale -E UTF8 -A trust >/dev/null
  # No TCP listener. Only the owner of the temporary directory can reach its socket.
  cat >> "$work/db/postgresql.conf" <<PG
listen_addresses = ''
unix_socket_directories = '$work'
timezone = 'UTC'
PG
  pg_ctl -D "$work/db" -l "$work/postgres.log" -w start >/dev/null
  export DATABASE_URL="$(node -e "const u=new URL('postgresql://task_qa@localhost/postgres'); u.searchParams.set('host', process.env.ABI_TASK_QA_DIR); process.stdout.write(u.href)")"
else
  export POSTGRES_PASSWORD="$(node -p "require('crypto').randomBytes(24).toString('hex')")"
  container=$(docker run --rm -d --label abi.test=staff-tasks --tmpfs /var/lib/postgresql/data \
    -e POSTGRES_PASSWORD -e POSTGRES_USER=task_qa -p 127.0.0.1::5432 postgres:16-alpine)
  export ABI_TASK_QA_CONTAINER="$container"
  export DATABASE_URL="postgresql://task_qa:$POSTGRES_PASSWORD@$(docker port "$container" 5432/tcp)/postgres"
  for attempt in {1..30}; do
    if docker exec "$container" pg_isready -h 127.0.0.1 -U task_qa -d postgres >/dev/null; then break; fi
    if [[ "$attempt" == 30 ]]; then echo 'The test database did not start.' >&2; exit 1; fi
    sleep 1
  done
fi
export SKIP_DB_MIGRATIONS=true S3_BUCKET='' NEXT_TELEMETRY_DISABLED=1
export PAYLOAD_SECRET="$(node -p "require('crypto').randomBytes(32).toString('hex')")"
export ABI_TASK_QA_PASSWORD="$(node -p "require('crypto').randomBytes(18).toString('hex')")"
bin=../../node_modules/.bin
# The app sees only the test credentials and socket, even on a machine with development services configured.
test_env=(env -i "PATH=$PATH" "HOME=$HOME" "DATABASE_URL=$DATABASE_URL" "PAYLOAD_SECRET=$PAYLOAD_SECRET"
  "ABI_TASK_QA_DIR=$work" "ABI_TASK_QA_CONTAINER=$ABI_TASK_QA_CONTAINER" "ABI_TASK_QA_PASSWORD=$ABI_TASK_QA_PASSWORD"
  SKIP_DB_MIGRATIONS=true S3_BUCKET= NEXT_TELEMETRY_DISABLED=1)
if [[ "$suite" == data ]]; then
  "${test_env[@]}" "$bin/vitest" run --config tests/tasks/vitest.config.mts tests/tasks/data.test.ts
else
  port="$(node -e "const s=require('net').createServer(); s.listen(0,'127.0.0.1',()=>{console.log(s.address().port);s.close()})")"
  "${test_env[@]}" "$bin/tsx" tests/tasks/browser-seed.ts
  "${test_env[@]}" "ABI_TASK_QA_PORT=$port" "E2E_SHOTS=${E2E_SHOTS:-}" "$bin/playwright" test --config tests/tasks/playwright.config.ts
fi
