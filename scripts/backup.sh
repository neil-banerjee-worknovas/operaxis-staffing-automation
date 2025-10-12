#!/bin/bash

# Database Backup Script for Neon PostgreSQL
# Creates timestamped backups in the backups/ directory
# Keeps backups for 7 days (configurable)

set -e  # Exit on error
set -o pipefail  # Catch failures in pipes

# Load environment variables
if [ -f .env ]; then
    export $(grep -v '^#' .env | xargs)
fi

# Configuration
BACKUP_DIR="./backups"
RETENTION_DAYS=7
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/backup_$TIMESTAMP.dump"

# Validate DATABASE_URL exists
if [ -z "$DATABASE_URL" ]; then
    echo "❌ Error: DATABASE_URL environment variable is not set"
    echo "Please set DATABASE_URL in your .env file"
    exit 1
fi

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

echo "📦 Starting database backup..."
echo "📅 Timestamp: $TIMESTAMP"
echo "📁 Output: $BACKUP_FILE"

# Run pg_dump with custom format (compressed, restorable)
pg_dump "$DATABASE_URL" -Fc -v -f "$BACKUP_FILE"

BACKUP_EXIT_CODE=$?

# Verify backup file was created and has content
if [ $BACKUP_EXIT_CODE -eq 0 ] && [ -f "$BACKUP_FILE" ] && [ -s "$BACKUP_FILE" ]; then
    FILE_SIZE=$(du -h "$BACKUP_FILE" | cut -f1)
    echo ""
    echo "✅ Backup completed successfully!"
    echo "📊 Size: $FILE_SIZE"
    echo "📂 Location: $BACKUP_FILE"
    
    # Clean up old backups (older than RETENTION_DAYS)
    echo "🧹 Cleaning up backups older than $RETENTION_DAYS days..."
    find "$BACKUP_DIR" -name "backup_*.dump" -mtime +$RETENTION_DAYS -delete
    
    BACKUP_COUNT=$(ls -1 "$BACKUP_DIR"/*.dump 2>/dev/null | wc -l)
    echo "📚 Total backups: $BACKUP_COUNT"
    exit 0
elif [ $BACKUP_EXIT_CODE -ne 0 ]; then
    echo ""
    echo "❌ Backup failed with exit code $BACKUP_EXIT_CODE"
    echo "Check the error messages above for details"
    exit $BACKUP_EXIT_CODE
else
    echo ""
    echo "❌ Backup file was not created or is empty"
    exit 1
fi
