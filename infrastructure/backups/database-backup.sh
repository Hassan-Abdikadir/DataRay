#!/usr/bin/env bash
set -euo pipefail

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_DIR="${BACKUP_DIR:-./backups}"
mkdir -p "$BACKUP_DIR"

pg_dump "${DATABASE_URL:?DATABASE_URL is required}" > "${BACKUP_DIR}/dataray_${TIMESTAMP}.sql"
echo "Backup saved to ${BACKUP_DIR}/dataray_${TIMESTAMP}.sql"
