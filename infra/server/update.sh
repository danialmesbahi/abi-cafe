#!/usr/bin/env bash
# Bring the demo up to date with the latest pushed branch (DEMO_BRANCH in .env: demo for now, main at launch).
#   ./update.sh           rebuild + restart only if the branch moved (the timer runs this)
#   ./update.sh --force   rebuild + restart anyway
# The running site keeps serving while the new build compiles; a failed build changes nothing.
set -euo pipefail

# The server's link abroad (GitHub, registries) comes and goes: retry a few times before giving up.
retry() {
  local n
  for n in 1 2 3 4; do "$@" && return 0; echo "retry $n: $*"; sleep $((n * 20)); done
  return 1
}

main() {
  cd "$(dirname "$0")"
  if [ "${1:-}" = "--deploy" ]; then deploy "$2"; return; fi
  exec 9>/tmp/abi-demo-update.lock
  flock -n 9 || { echo "another update is running"; exit 0; }
  local branch repo old new
  branch=$(sed -n 's/^DEMO_BRANCH=//p' .env | tail -1)
  branch=${branch:-demo}
  # Only approved work goes online (the user's rule): demo now, main at launch. Never dev.
  case "$branch" in
    demo|main) ;;
    *) echo "refusing to deploy '$branch': only demo or main may go online"; exit 1 ;;
  esac
  repo=$(cd ../.. && pwd)
  retry git -C "$repo" fetch -q origin "$branch"
  old=$(cat .deployed 2>/dev/null || echo none)
  new=$(git -C "$repo" rev-parse "origin/$branch")
  if [ "$old" = "$new" ] && [ "${1:-}" != "--force" ]; then exit 0; fi
  echo "[$(date -Is)] deploying $branch ${new:0:7} (was ${old:0:7})"
  # -f: the server's checkout follows git only; a hand edit there must not stop every deploy.
  git -C "$repo" checkout -q -f -B "$branch" "origin/$branch"
  git -C "$repo" reset -q --hard "origin/$branch"
  # Continue in the script just pulled (bash has already read this one), keeping the lock.
  exec ./update.sh --deploy "$new"
}

deploy() {
  local new=$1 repo
  repo=$(cd ../.. && pwd)
  docker compose up -d --wait postgres s3 redis
  # The build applies the new migrations to the live database (Dockerfile, build stage), so keep
  # a copy from just before it, as a hand deploy would. No copy, no deploy.
  snapshot_db "$new"
  # A full disk fails the build half way: make room first if less than 6 GB is free.
  if [ "$(df --output=avail -k / | tail -1)" -lt 6291456 ]; then docker builder prune -af >/dev/null || true; fi
  retry docker compose build web games
  docker compose up -d --remove-orphans --wait
  # Caddy's Caddyfile is a single mounted file: git replaces it with a new file, and the running
  # container keeps seeing the old one (a reload would read the old one again). When the pulled
  # file differs from the one Caddy sees, start Caddy again on it (a second or two).
  local caddyfile
  caddyfile=$(sed -n 's/^CADDYFILE=//p' .env | tail -1 | tr -d '"')
  if ! docker compose exec -T caddy cat /etc/caddy/Caddyfile | cmp -s - "${caddyfile:-Caddyfile}"; then
    docker compose up -d --force-recreate caddy
  fi
  tidy
  echo "$new" > .deployed
  echo "[$(date -Is)] live: $(git -C "$repo" log -1 --format='%h %s')"
  warm || true
}

# Copy the database to /var/backups/abi-cafe/db-predeploy-<time>-<commit>.sql.gz; keep the last 10.
snapshot_db() {
  local dest=/var/backups/abi-cafe file
  mkdir -p "$dest" && chmod 700 "$dest"
  file="$dest/db-predeploy-$(date -u +%Y%m%d-%H%M%S)-${1:0:7}.sql.gz"
  docker compose exec -T postgres pg_dump -U abi abi </dev/null | gzip > "$file.part"
  mv "$file.part" "$file"
  ls -1t "$dest"/db-predeploy-*.sql.gz | tail -n +11 | xargs -r rm -f
  echo "[$(date -Is)] database copied to $file"
}

# Every build leaves gigabytes behind that nothing else removes (2026-11-07: 28 GB of build cache;
# 2026-12-16: 18 GB again, because `--max-used-space 3gb` did not shrink the cache with the
# containerd image store), and Arvan's whole-server backup bills by the space used.
tidy() {
  docker image prune -f >/dev/null
  # Drop all of it. Measured 2026-12-16: the cache of the last build alone held 12 GB of the
  # 15 GB in /var/lib/containerd (the running images need 3 GB), and a build without it took
  # about as long (≈7 minutes: npm ci is the only step it saves, the Next build always reruns).
  docker builder prune -af >/dev/null 2>&1 || true
  # Deleted files only leave Arvan's virtual disk (and its whole-server backup, billed by size)
  # once the blocks are discarded, and Ubuntu's fstrim timer runs once a week: a few deploys in
  # between made the backup 25 GB while df showed 15 GB. Discard at once.
  fstrim / >/dev/null 2>&1 || true
}

# Resize the pictures of the busiest pages now, so the first visitor doesn't wait for them.
warm() {
  docker compose exec -T web sh -c '
    for page in / /menu; do wget -qO- "http://127.0.0.1:3000$page"; done \
      | grep -o "/_next/image\.webp?url=[^\" ,]*" | sed "s/&amp;/\&/g" | sort -u \
      | while read -r u; do wget -qO /dev/null --header "Accept: image/webp" "http://127.0.0.1:3000$u"; done'
  echo "[$(date -Is)] images warmed"
}

main "$@"
exit
