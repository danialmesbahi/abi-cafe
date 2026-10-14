#!/bin/sh
# Put the site behind the ArvanCloud CDN, or take it back out.
#   ./cdn-mode.sh on    CDN edge holds the certificate, talks to us over HTTP (Caddyfile.cdn)
#   ./cdn-mode.sh off   back to direct mode: Caddy gets Let's Encrypt certificates itself
# Turn the CDN on in the ArvanCloud panel at the same time (see docs/demo-server-fa.md).
set -eu
cd "$(dirname "$0")"
mode=${1:?usage: ./cdn-mode.sh on|off}

setvar() { sed -i "/^$1=/d" .env; printf '%s=%s\n' "$1" "$2" >> .env; }

case "$mode" in
  on)
    ranges=$(curl -fsS --retry 3 https://www.arvancloud.ir/fa/ips.txt \
      | tr -d '\r' | grep -E '^[0-9a-fA-F:.]+/[0-9]+$' | tr '\n' ' ' | sed 's/ $//')
    [ -n "$ranges" ] || { echo "could not read ArvanCloud's address list"; exit 1; }
    setvar CADDYFILE Caddyfile.cdn
    setvar CDN_RANGES "\"$ranges\""
    setvar TRUSTED_PROXY_HOPS 1
    ;;
  off)
    setvar CADDYFILE ""
    setvar CDN_RANGES ""
    setvar TRUSTED_PROXY_HOPS ""
    ;;
  *) echo "usage: ./cdn-mode.sh on|off"; exit 1 ;;
esac

docker compose up -d --force-recreate caddy web >/dev/null
echo "cdn mode: $mode"
