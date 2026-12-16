#!/usr/bin/env bash
# First-time setup of the demo on a fresh Ubuntu 24.04 server (run as root, from this folder,
# inside a clone of the repo). See docs/demo-server-fa.md.
#   DEMO_DOMAIN=1-2-3-4.sslip.io GAMES_DOMAIN=games.1-2-3-4.sslip.io ./setup.sh
# Safe to run again: it keeps an existing .env and data.
#   ./setup.sh --prepare   only packages, swap, firewall, .env (the site is not started)
set -euo pipefail

main() {
  cd "$(dirname "$0")"
  [ "$(id -u)" = 0 ] || { echo "run as root"; exit 1; }

  echo "== packages (Docker from Ubuntu's own archive)"
  export DEBIAN_FRONTEND=noninteractive
  apt-get update -q
  apt-get install -yq docker.io docker-compose-v2 docker-buildx git openssl ufw curl
  # Docker Hub refuses servers in Iran; use a mirror when it does.
  code=$(curl -s -m 10 -o /dev/null -w '%{http_code}' https://registry-1.docker.io/v2/ || true)
  if [ "$code" != 401 ]; then
    mirror=${REGISTRY_MIRROR:-https://docker.arvancloud.ir}
    echo "Docker Hub unreachable, using mirror $mirror"
    printf '{ "registry-mirrors": ["%s"] }\n' "$mirror" > /etc/docker/daemon.json
  fi
  systemctl enable --now docker
  systemctl restart docker

  echo "== swap (the Next build needs memory)"
  if ! swapon --show | grep -q .; then
    fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
    grep -q /swapfile /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
  fi

  echo "== firewall: ssh, http, https"
  ufw allow OpenSSH >/dev/null && ufw allow 80/tcp >/dev/null && ufw allow 443 >/dev/null
  ufw --force enable >/dev/null

  echo "== .env (random secrets, never printed)"
  if [ ! -f .env ]; then
    : "${DEMO_DOMAIN:?set DEMO_DOMAIN}" "${GAMES_DOMAIN:?set GAMES_DOMAIN}"
    rnd() { openssl rand -hex "$1"; }
    sed -e "s|^DEMO_DOMAIN=.*|DEMO_DOMAIN=$DEMO_DOMAIN|" \
        -e "s|^GAMES_DOMAIN=.*|GAMES_DOMAIN=$GAMES_DOMAIN|" \
        -e "s|^REDIRECT_DOMAINS=.*|REDIRECT_DOMAINS=\"${REDIRECT_DOMAINS:-}\"|" \
        -e "s|^NPM_REGISTRY=.*|NPM_REGISTRY=${NPM_REGISTRY:-}|" \
        -e "s|^SEED_ADMIN_PASSWORD=.*|SEED_ADMIN_PASSWORD=$(rnd 12)|" \
        -e "s|^POSTGRES_PASSWORD=.*|POSTGRES_PASSWORD=$(rnd 16)|" \
        -e "s|^PAYLOAD_SECRET=.*|PAYLOAD_SECRET=$(rnd 32)|" \
        -e "s|^IP_HASH_SALT=.*|IP_HASH_SALT=$(rnd 16)|" \
        -e "s|^GAMES_SECRET=.*|GAMES_SECRET=$(rnd 32)|" \
        -e "s|^S3_SECRET_ACCESS_KEY=.*|S3_SECRET_ACCESS_KEY=$(rnd 20)|" \
        env.example > .env
    chmod 600 .env
  fi
  set -a; . ./.env; set +a
  cat > s3.json <<JSON
{ "identities": [ { "name": "abi", "credentials": [{ "accessKey": "$S3_ACCESS_KEY_ID", "secretKey": "$S3_SECRET_ACCESS_KEY" }],
  "actions": ["Admin", "Read", "Write", "List", "Tagging"] } ] }
JSON
  # the seaweedfs image runs weed as user seaweed (uid 1000), which must read this file
  chown 1000:1000 s3.json && chmod 600 s3.json
  mkdir -p auth
  if [ "${1:-}" = "--prepare" ]; then echo "prepared; run ./setup.sh again to start the site"; exit 0; fi

  echo "== database, storage, first seed"
  docker compose up -d --wait postgres
  docker compose up -d s3 redis
  for _ in $(seq 30); do curl -s -o /dev/null 127.0.0.1:8333 && break; sleep 2; done
  if [ ! -f .seeded ]; then
    docker compose build tools
    docker compose run --rm tools
    touch .seeded
  fi

  echo "== build and start the site"
  ./update.sh --force

  echo "== auto-update every 2 minutes from origin/$DEMO_BRANCH"
  dir=$(pwd)
  cat > /etc/systemd/system/abi-demo-update.service <<UNIT
[Unit]
Description=Update the Cafe Abi demo from git
After=docker.service network-online.target
[Service]
Type=oneshot
ExecStart=$dir/update.sh
UNIT
  cat > /etc/systemd/system/abi-demo-update.timer <<UNIT
[Unit]
Description=Check the Cafe Abi branch every 2 minutes
[Timer]
OnBootSec=2min
OnUnitActiveSec=2min
[Install]
WantedBy=timers.target
UNIT
  cat > /etc/systemd/system/abi-demo-backup.service <<UNIT
[Unit]
Description=Nightly backup of the Cafe Abi database and uploads
After=docker.service
[Service]
Type=oneshot
ExecStart=$dir/backup.sh
UNIT
  cat > /etc/systemd/system/abi-demo-backup.timer <<UNIT
[Unit]
Description=Back up Cafe Abi every night
[Timer]
OnCalendar=*-*-* 04:00:00
Persistent=true
[Install]
WantedBy=timers.target
UNIT
  # The system journal grew to 826 MB by 2026-12-16 (default cap: 10% of the disk). 200 MB is weeks.
  mkdir -p /etc/systemd/journald.conf.d
  printf '[Journal]\nSystemMaxUse=200M\n' > /etc/systemd/journald.conf.d/abi.conf
  systemctl restart systemd-journald
  systemctl daemon-reload
  systemctl enable --now abi-demo-update.timer abi-demo-backup.timer
  echo "done: https://$DEMO_DOMAIN  (staff login: $SEED_ADMIN_EMAIL, password in $dir/.env)"
}

main "$@"
exit
