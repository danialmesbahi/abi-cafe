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
  docker compose up -d postgres s3 redis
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
  docker image prune -f >/dev/null
  # Every build leaves gigabytes of build cache behind and nothing else ever removes it: by
  # 2026-11-07 it had filled 28 GB of the 47 GB disk (and Arvan's weekly backup bills by size).
  # Keep at most 3 GB, enough for a quick rebuild of an unchanged dependency layer.
  docker builder prune -af --max-used-space 3gb >/dev/null 2>&1 || true
  # Deleted files only leave Arvan's virtual disk (and its whole-server backup, billed by size)
  # once the blocks are discarded, and Ubuntu's fstrim timer runs once a week: a few deploys in
  # between made the backup 25 GB while df showed 15 GB. Discard at once.
  fstrim / >/dev/null 2>&1 || true
  echo "$new" > .deployed
  echo "[$(date -Is)] live: $(git -C "$repo" log -1 --format='%h %s')"
  warm || true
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
