#!/usr/bin/env bash
set -euo pipefail

BACKUP_FILE="${1:?Usage: restore-database.sh <path-to-sql-file>}"
psql "${DATABASE_URL:?DATABASE_URL is required}" < "$BACKUP_FILE"
echo "Restored database from $BACKUP_FILE"
