#!/bin/bash

# Database Restore Script for Neon PostgreSQL
# Restores a backup file to a target database
# Usage: BACKUP_FILE=backups/backup_xxx.dump DATABASE_RESTORE_URL=xxx ./scripts/restore.sh

set -e  # Exit on error
set -o pipefail  # Catch failures in pipes

# Load environment variables
if [ -f .env ]; then
    export $(grep -v '^#' .env | xargs)
fi

# Validate required environment variables
if [ -z "$DATABASE_RESTORE_URL" ]; then
    echo "❌ Error: DATABASE_RESTORE_URL environment variable is not set"
    echo ""
    echo "Usage:"
    echo "  DATABASE_RESTORE_URL=<target-db-url> BACKUP_FILE=<path> ./scripts/restore.sh"
    echo ""
    echo "Example:"
    echo "  DATABASE_RESTORE_URL=postgresql://user:pass@host/db BACKUP_FILE=backups/latest.dump ./scripts/restore.sh"
    exit 1
fi

# Determine backup file
if [ -z "$BACKUP_FILE" ]; then
    # If no BACKUP_FILE specified, use the most recent backup
    BACKUP_FILE=$(ls -t backups/backup_*.dump 2>/dev/null | head -n1)
    
    if [ -z "$BACKUP_FILE" ]; then
        echo "❌ Error: No backup files found in backups/ directory"
        echo "Please create a backup first using: ./scripts/backup.sh"
        exit 1
    fi
    
    echo "📂 No BACKUP_FILE specified, using most recent: $BACKUP_FILE"
fi

# Validate backup file exists
if [ ! -f "$BACKUP_FILE" ]; then
    echo "❌ Error: Backup file not found: $BACKUP_FILE"
    exit 1
fi

FILE_SIZE=$(du -h "$BACKUP_FILE" | cut -f1)
# Extract safe database info (hide credentials)
DB_HOST=$(echo "$DATABASE_RESTORE_URL" | sed -E 's|.*@([^/]+).*|\1|')
DB_NAME=$(echo "$DATABASE_RESTORE_URL" | sed -E 's|.*/([^?]+).*|\1|')

echo "🔄 Starting database restore..."
echo "📁 Backup file: $BACKUP_FILE"
echo "📊 Size: $FILE_SIZE"
echo "🎯 Target: $DB_NAME @ $DB_HOST"
echo ""
echo "⚠️  WARNING: This will OVERWRITE all data in the target database!"
echo "Press Ctrl+C within 5 seconds to cancel..."
sleep 5

# Run pg_restore with Neon-compatible flags
echo "📥 Restoring backup..."
pg_restore -v \
    --clean \
    --no-owner \
    --no-tablespaces \
    -d "$DATABASE_RESTORE_URL" \
    "$BACKUP_FILE"

RESTORE_EXIT_CODE=$?

if [ $RESTORE_EXIT_CODE -eq 0 ]; then
    echo ""
    echo "✅ Database restore completed successfully!"
    echo "🔍 Verify the restored data before using in production"
    exit 0
else
    echo ""
    echo "❌ Restore failed with exit code $RESTORE_EXIT_CODE"
    echo "Check the error messages above for details"
    exit $RESTORE_EXIT_CODE
fi
