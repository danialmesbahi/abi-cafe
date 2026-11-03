#!/usr/bin/env bash
# «موتورخانه» on this server: make the panel's second-code secret, show the QR code to scan, and
# put ENGINE_OWNER / ENGINE_TOTP_SECRET into .env (replacing old ones), then restart the site.
#   ./engine-setup.sh <counter-username>
# Run it yourself in an interactive terminal: the secret appears only on this screen and in .env.
set -euo pipefail
cd "$(dirname "$0")"
owner=${1:?usage: ./engine-setup.sh <counter-username>}
docker compose --profile tools build -q tools >/dev/null
out=$(docker compose run --rm --no-deps -T tools node scripts/engine-setup.mjs "$owner")
printf '%s\n' "$out" | sed '/^ENGINE_/d; /put these two lines/d; /^$/d'
lines=$(printf '%s\n' "$out" | grep '^ENGINE_')
sed -i '/^ENGINE_OWNER=/d; /^ENGINE_TOTP_SECRET=/d' .env
printf '%s\n' "$lines" >> .env
if [ -n "$(docker compose ps -q web 2>/dev/null)" ]; then docker compose up -d web >/dev/null; fi
echo "Saved in .env (the site picks it up on its next start). Scan the code above in your authenticator app."
