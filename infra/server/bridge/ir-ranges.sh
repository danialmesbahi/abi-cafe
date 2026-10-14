#!/bin/sh
# Writes ir/ir.caddy: every address block RIPE has delegated to Iran (public, free, updated daily),
# as one Caddy `client_ip` line, then reloads the bridge's Caddy. A timer runs it weekly.
set -eu
cd "$(dirname "$0")"
mkdir -p ir
tmp=$(mktemp)
trap 'rm -f "$tmp" "$tmp.out"' EXIT
curl -fsS --retry 3 https://ftp.ripe.net/pub/stats/ripencc/delegated-ripencc-latest > "$tmp"
python3 - "$tmp" > "$tmp.out" <<'PY'
import ipaddress, sys
v4, v6 = [], []
for line in open(sys.argv[1]):
    p = line.strip().split('|')
    if len(p) < 7 or p[1] != 'IR' or p[6] not in ('allocated', 'assigned'):
        continue
    if p[2] == 'ipv4':
        first = ipaddress.IPv4Address(p[3])
        v4 += ipaddress.summarize_address_range(first, first + int(p[4]) - 1)
    elif p[2] == 'ipv6':
        v6.append(ipaddress.IPv6Network(f'{p[3]}/{p[4]}'))
nets = list(ipaddress.collapse_addresses(v4)) + list(ipaddress.collapse_addresses(v6))
if len(nets) < 100:
    sys.exit(f'only {len(nets)} Iranian ranges; keeping the old list')
print('client_ip ' + ' '.join(map(str, nets)))
PY
# Overwrite in place (same file), so the running container sees the new list.
cat "$tmp.out" > ir/ir.caddy
docker exec abi-front caddy reload --config /etc/caddy/Caddyfile >/dev/null 2>&1 || true
echo "Iranian ranges: $(wc -w < ir/ir.caddy)"
