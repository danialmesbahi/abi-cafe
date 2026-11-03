#!/usr/bin/env bash
# Put a simple shared password on the demo (or take it off with --off).
#   ./setup-password.sh <user>   asks for the password, never echoes it
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p auth
if [ "${1:-}" = "--off" ]; then rm -f auth/site.caddy; else
  user=${1:?usage: ./setup-password.sh <user> | --off}
  read -rsp "password: " pw; echo
  hash=$(docker compose exec -T caddy caddy hash-password --plaintext "$pw")
  printf 'basic_auth {\n\t%s %s\n}\n' "$user" "$hash" > auth/site.caddy
fi
docker compose exec -T caddy caddy reload --config /etc/caddy/Caddyfile
echo ok
