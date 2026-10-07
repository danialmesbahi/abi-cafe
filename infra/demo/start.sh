#!/bin/sh
# Demo container: a small Postgres, then the site.
set -e
pg_ctl -D "$PGDATA" -o "-c listen_addresses=127.0.0.1 -c shared_buffers=16MB -c max_connections=20 -c work_mem=2MB" -w start
: "${PAYLOAD_SECRET:=$(head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n')}"
: "${IP_HASH_SALT:=$(head -c 16 /dev/urandom | od -An -tx1 | tr -d ' \n')}"
export PAYLOAD_SECRET IP_HASH_SALT
exec node apps/web/server.js
