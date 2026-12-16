#!/bin/sh
# Set up (or refresh) the Germany bridge in /opt/abi-bridge from these files. Run as root on the
# bridge. Keeps users.json (the tunnel's user and password). See docs/demo-server-fa.md.
set -eu
src=$(cd "$(dirname "$0")" && pwd)
dst=/opt/abi-bridge
mkdir -p "$dst"
cp "$src/Caddyfile" "$src/docker-compose.yml" "$src/nginx.conf" "$src/warm.sh" "$dst/"
mkdir -p "$dst/instagram" "$dst/instagram-out"
cp "$src/instagram/Dockerfile" "$src/instagram/read.mjs" "$dst/instagram/"
# the reader runs as the Playwright image's pwuser (uid 1001)
chown 1001:1001 "$dst/instagram-out"
[ -f "$dst/users.json" ] || { echo "$dst/users.json is missing (the tunnel's user and password)"; exit 1; }
cd "$dst"

docker compose version >/dev/null 2>&1 || { apt-get update -qq && apt-get install -y -qq docker-compose-v2; }

# only ArvanCloud's edges may pass on the visitor's address
ranges=$(curl -fsS --retry 3 https://www.arvancloud.ir/fa/ips.txt \
  | tr -d '\r' | grep -E '^[0-9a-fA-F:.]+/[0-9]+$' | tr '\n' ' ' | sed 's/ $//')
[ -n "$ranges" ] || { echo "could not read ArvanCloud's address list"; exit 1; }
touch .env
sed -i '/^CDN_RANGES=/d' .env
printf 'CDN_RANGES="%s"\n' "$ranges" >> .env

docker rm -f abi-tunnel abi-shelf abi-front abi-instagram abi-warm >/dev/null 2>&1 || true
docker compose up -d --build
# one address for everyone since 2026-10-15: the old weekly list of Iranian addresses is gone
rm -rf ir ir-ranges.sh
( crontab -l 2>/dev/null | grep -v ir-ranges.sh ) | crontab - || true
docker compose ps
