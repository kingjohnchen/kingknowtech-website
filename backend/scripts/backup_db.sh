#!/usr/bin/env bash
set -euo pipefail

: "${DATABASE_URL:?DATABASE_URL is required}"

case "$DATABASE_URL" in
  postgresql+asyncpg://*) PG_URL="postgresql://${DATABASE_URL#postgresql+asyncpg://}" ;;
  *) PG_URL="$DATABASE_URL" ;;
esac

BACKUP_DIR="${BACKUP_DIR:-./backups}"
mkdir -p "$BACKUP_DIR"

STAMP="$(date +%Y%m%d_%H%M%S)"
FILE="$BACKUP_DIR/kingknow_${STAMP}.dump"

pg_dump --format=custom --file="$FILE" "$PG_URL"
echo "Backup created: $FILE"
