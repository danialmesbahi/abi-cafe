#!/usr/bin/env bash
# Nightly copy of the database and the uploaded files (photos, voices) on this server.
# Keeps the last 7 days in /var/backups/abi-cafe. The timer from setup.sh runs it at 04:00.
#   restore db:    gunzip -c db-<day>.sql.gz | docker compose exec -T postgres psql -U abi abi
#   restore files: docker run --rm -v abi-demo_s3data:/data -v /var/backups/abi-cafe:/b alpine \
#                    sh -c 'rm -rf /data/* && tar -xzf /b/files-<day>.tar.gz -C /data'
set -euo pipefail
cd "$(dirname "$0")"
dest=/var/backups/abi-cafe
day=$(date +%F)
mkdir -p "$dest" && chmod 700 "$dest"
docker compose exec -T postgres pg_dump -U abi abi | gzip > "$dest/db-$day.sql.gz"
docker run --rm -v abi-demo_s3data:/data:ro -v "$dest":/b alpine tar -czf "/b/files-$day.tar.gz" -C /data .
find "$dest" -name 'db-*.sql.gz' -mtime +7 -delete
find "$dest" -name 'files-*.tar.gz' -mtime +7 -delete
# Hand the freed blocks back to Arvan's disk every night, so its backup counts only live data (see update.sh).
fstrim / >/dev/null 2>&1 || true
echo "[$(date -Is)] backup $day: $(du -sh "$dest" | cut -f1) in $dest"
