#!/bin/sh
# Turn on the site's second address and the Germany bridge's tunnel on this (Iran) server.
#   ./two-doors.sh <bridge IP> [alt domain]     e.g. ./two-doors.sh 194.5.192.122 abicafe.ir
# abicafe.ir is then served straight from here (no redirect to the main domain), games also on
# games.abicafe.ir, and the bridge-client container keeps the tunnel open. See docs/demo-server-fa.md
# → «پل آلمان و دو آدرس سایت». The tunnel's password comes from /opt/abi-bridge/env (AUTH=…) or
# stays as it is in .env; it is never printed.
set -eu
cd "$(dirname "$0")"
ip=${1:?usage: ./two-doors.sh <bridge IP> [alt domain]}
alt=${2:-abicafe.ir}

setvar() { sed -i "/^$1=/d" .env; printf '%s=%s\n' "$1" "$2" >> .env; }
get() { sed -n "s/^$1=//p" .env | tail -1 | tr -d '"'; }

setvar ALT_DOMAINS "\"$alt\""
setvar ALT_SITE_URLS "https://$alt"
setvar ALT_GAMES_DOMAINS "games.$alt"
# the second address is served now, not redirected (www.<alt> still redirects)
setvar REDIRECT_DOMAINS "\"$(get REDIRECT_DOMAINS | tr ' ' '\n' | grep -vx "$alt" | tr '\n' ' ' | sed 's/ $//')\""
setvar TRUSTED_PROXY_HOPS 1
setvar COMPOSE_PROFILES bridge
setvar BRIDGE_URL "http://$ip:8088"
if [ -f /opt/abi-bridge/env ]; then
  auth=$(sed -n 's/^AUTH=//p' /opt/abi-bridge/env)
  [ -n "$auth" ] && setvar BRIDGE_AUTH "$auth"
fi
[ -n "$(get BRIDGE_AUTH)" ] || { echo "BRIDGE_AUTH is empty: put <user>:<password> from the bridge's users.json in .env"; exit 1; }

# the tunnel's client is now one of this compose project's services
docker rm -f abi-bridge-client >/dev/null 2>&1 || true
# rebuild: the game server addresses go into the page's security policy at build time.
# Wait for a deploy the timer may be running, or update.sh would skip ours.
while ! flock -n /tmp/abi-demo-update.lock true; do echo "waiting for the running deploy…"; sleep 15; done
./update.sh --force
docker compose ps bridge-client
echo "two doors on: https://$alt served here, tunnel to $ip"
