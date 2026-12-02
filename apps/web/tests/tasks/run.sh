#!/usr/bin/env bash
# From the repo root: bash apps/web/tests/tasks/run.sh [data|browser|all]
# PostgreSQL initdb and pg_ctl must be on PATH (or set PG_BINDIR).
set -euo pipefail
cd "$(dirname "$0")/../.."
suite=${1:-all}
case "$suite" in data|browser|all) ;; *) exit 2 ;; esac
if [[ -n ${PG_BINDIR:-} ]]; then export PATH="$PG_BINDIR:$PATH"; fi
command -v initdb >/dev/null && command -v pg_ctl >/dev/null || { echo 'PostgreSQL initdb and pg_ctl are required.' >&2; exit 1; }
if [[ "$suite" == all ]]; then
  bash tests/tasks/run.sh data
  exec bash tests/tasks/run.sh browser
fi
mkdir -p .next
work=$(mktemp -d "$PWD/.next/tasks-qa.XXXXXX")
cleanup() {
  if [[ -f "$work/db/postmaster.pid" ]]; then
    pg_ctl -D "$work/db" -m fast -w stop >/dev/null || return 1
  fi
  rm -rf "$work"
}
trap cleanup EXIT
trap 'exit 130' INT TERM
initdb -D "$work/db" -U task_qa --no-locale -E UTF8 -A trust >/dev/null
# No TCP listener. Only the owner of the freshly created directory can reach its socket.
cat >> "$work/db/postgresql.conf" <<PG
listen_addresses = ''
unix_socket_directories = '$work'
timezone = 'UTC'
PG
pg_ctl -D "$work/db" -l "$work/postgres.log" -w start >/dev/null
export ABI_TASK_QA_DIR="$work"
export DATABASE_URL="$(node -e "const u=new URL('postgresql://task_qa@localhost/postgres'); u.searchParams.set('host', process.env.ABI_TASK_QA_DIR); process.stdout.write(u.href)")"
export SKIP_DB_MIGRATIONS=true S3_BUCKET='' NEXT_TELEMETRY_DISABLED=1
export PAYLOAD_SECRET="$(node -p "require('crypto').randomBytes(32).toString('hex')")"
export ABI_TASK_QA_PASSWORD="$(node -p "require('crypto').randomBytes(18).toString('hex')")"
bin=../../node_modules/.bin
# The app sees only the test credentials and socket, even on a machine with development services configured.
test_env=(env -i "PATH=$PATH" "HOME=$HOME" "DATABASE_URL=$DATABASE_URL" "PAYLOAD_SECRET=$PAYLOAD_SECRET"
  "ABI_TASK_QA_DIR=$work" "ABI_TASK_QA_PASSWORD=$ABI_TASK_QA_PASSWORD" SKIP_DB_MIGRATIONS=true S3_BUCKET= NEXT_TELEMETRY_DISABLED=1)
if [[ "$suite" == data ]]; then
  "${test_env[@]}" "$bin/vitest" run --config tests/tasks/vitest.config.mts tests/tasks/data.test.ts
else
  port="$(node -e "const s=require('net').createServer(); s.listen(0,'127.0.0.1',()=>{console.log(s.address().port);s.close()})")"
  "${test_env[@]}" "$bin/tsx" tests/tasks/browser-seed.ts
  "${test_env[@]}" "ABI_TASK_QA_PORT=$port" "$bin/playwright" test --config tests/tasks/playwright.config.ts
fi
