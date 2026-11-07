#!/bin/sh
# One address for everyone (since 2026-10-15): abicafe.com, through the Germany bridge's tunnel.
#   ./one-door.sh [bridge IP] [other domain]     e.g. ./one-door.sh 194.5.192.122 abicafe.ir
# abicafe.ir (and www.abicafe.ir) go back to redirecting to abicafe.com; games stay on
# games.abicafe.com; the bridge-client container keeps the tunnel open. When Iran's international
# link is cut, abicafe.com is pointed straight at this server (docs/demo-server-fa.md → «پل آلمان»).
# Undoes the two-address setup (two-doors.sh, 2026-10-14). The tunnel's password stays as it is in
# .env (or comes from /opt/abi-bridge/env); it is never printed.
set -eu
cd "$(dirname "$0")"
ip=${1:-}
other=${2:-abicafe.ir}

setvar() { sed -i "/^$1=/d" .env; printf '%s=%s\n' "$1" "$2" >> .env; }
get() { sed -n "s/^$1=//p" .env | tail -1 | tr -d '"'; }

setvar ALT_DOMAINS '""'
setvar ALT_SITE_URLS ''
setvar ALT_GAMES_DOMAINS ''
# the other address and its www redirect to the main one again
setvar REDIRECT_DOMAINS "\"$(printf '%s\n' $(get REDIRECT_DOMAINS) "$other" "www.$other" | sort -u | tr '\n' ' ' | sed 's/ $//')\""
setvar TRUSTED_PROXY_HOPS 1
setvar COMPOSE_PROFILES bridge
[ -n "$ip" ] && setvar BRIDGE_URL "https://$ip"
# the tunnel checks the bridge against its Caddy's root certificate (docs/demo-server-fa.md → «پل آلمان»)
[ -s /etc/abi-bridge-ca.crt ] || { echo "/etc/abi-bridge-ca.crt missing: copy it from the bridge: docker exec abi-front cat /data/caddy/pki/authorities/local/root.crt"; exit 1; }
if [ -z "$(get BRIDGE_AUTH)" ] && [ -f /opt/abi-bridge/env ]; then
  auth=$(sed -n 's/^AUTH=//p' /opt/abi-bridge/env)
  [ -n "$auth" ] && setvar BRIDGE_AUTH "$auth"
fi
[ -n "$(get BRIDGE_URL)" ] && [ -n "$(get BRIDGE_AUTH)" ] || { echo "BRIDGE_URL/BRIDGE_AUTH missing: ./one-door.sh <bridge IP>, and <user>:<password> from the bridge's users.json in .env"; exit 1; }

# rebuild: the site's addresses go into the page's security policy at build time.
# Wait for a deploy the timer may be running, or update.sh would skip ours.
while ! flock -n /tmp/abi-demo-update.lock true; do echo "waiting for the running deploy…"; sleep 15; done
./update.sh --force
docker compose ps bridge-client caddy
echo "one door: https://$(get DEMO_DOMAIN) through the tunnel; $other redirects to it"
