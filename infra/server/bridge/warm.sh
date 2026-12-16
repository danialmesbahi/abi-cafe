#!/bin/sh
# abi-warm: keeps the bridge's page shelf (nginx.conf, 18083) fresh. Every few minutes it asks for the
# guest pages as a visitor would. A copy still fresh is a HIT and costs nothing; a stale one is
# handed back at once and refreshed through the tunnel in the background. So after a quiet hour the
# first guest still gets the page from Germany in a fraction of a second, not after the slow link.
host=${MAIN_DOMAIN:-abicafe.com}
pages=${WARM_PAGES:-"/ /menu /about /voices /surveys /privacy"}
every=${WARM_EVERY:-240}
sleep 15
while :; do
	for p in $pages; do
		wget -q -O /dev/null -T 60 --header "Host: $host" --header "X-Forwarded-Proto: https" "http://127.0.0.1:18083$p" || true
	done
	sleep "$every"
done
