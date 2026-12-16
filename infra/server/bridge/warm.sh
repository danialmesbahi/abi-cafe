#!/bin/sh
# abi-warm: keeps the bridge's page shelf (nginx.conf, 18083) fresh.
# - Every 15 seconds it asks the site (straight through the tunnel, never cached) for its live
#   version (/api/public/live). When that moves, after a deploy or a change at the counter, it
#   empties the page shelf, so no guest and no CDN edge gets the page from before the change (or
#   a page whose forms point at the previous release's server actions), and warms it again.
# - Every few minutes it asks for the guest pages as a visitor would. A copy still fresh is a HIT
#   and costs nothing; a stale one is handed back at once and refreshed through the tunnel in the
#   background. So after a quiet hour the first guest still gets the page from Germany in a
#   fraction of a second, not after the slow link.
host=${MAIN_DOMAIN:-abicafe.com}
pages=${WARM_PAGES:-"/ /menu /about /voices /privacy"}
every=${WARM_EVERY:-240}
check=${WARM_CHECK:-15}
shelf=/var/cache/abi-pages

ask() { wget -q -O "$2" -T "$3" --header "Host: $host" --header "X-Forwarded-Proto: https" "http://127.0.0.1:$1" 2>/dev/null; }
warm() { for p in $pages; do ask "18083$p" /dev/null 60 || true; done; }

sleep 15
last=""
left=0
while :; do
	now=$(ask 18080/api/public/live - 20) || now=""
	if [ -n "$now" ] && [ -n "$last" ] && [ "$now" != "$last" ]; then
		find "$shelf" -type f -delete 2>/dev/null
		echo "$(date -u +%FT%TZ) site changed: page shelf emptied"
		left=0
	fi
	[ -n "$now" ] && last=$now
	if [ "$left" -le 0 ]; then
		warm
		left=$every
	fi
	sleep "$check"
	left=$((left - check))
done
