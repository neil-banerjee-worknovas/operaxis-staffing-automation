# Disaster Recovery Guide

## Database Backup & Restore Procedures

### Overview
WorkNovas Technologies uses automated PostgreSQL backups via `pg_dump` for disaster recovery. The database is hosted on Neon Serverless PostgreSQL.

---

## 📦 Backup Procedures

### Manual Backup
```bash
./scripts/backup.sh
```

**What it does:**
- Creates a compressed backup in `backups/backup_YYYYMMDD_HHMMSS.dump`
- Uses PostgreSQL custom format (`-Fc`) for compression
- Automatically cleans up backups older than 7 days
- Validates `DATABASE_URL` before starting

**Output:**
```
📦 Starting database backup...
📅 Timestamp: 20250112_143022
📁 Output: ./backups/backup_20250112_143022.dump
✅ Backup completed successfully!
📊 Size: 2.3M
📚 Total backups: 5
```

### Automated Nightly Backups
**Recommended Setup:** GitHub Actions or Replit Cron

**GitHub Actions Example** (`.github/workflows/backup.yml`):
```yaml
name: Nightly Database Backup
on:
  schedule:
    - cron: '0 2 * * *'  # 2 AM UTC daily
jobs:
  backup:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install PostgreSQL Client
        run: sudo apt-get install postgresql-client
      - name: Run Backup
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
        run: ./scripts/backup.sh
      - name: Upload to S3 (optional)
        run: |
          aws s3 cp backups/ s3://worknovas-backups/ --recursive
```

---

## 🔄 Restore Procedures

### Restore Latest Backup
```bash
# Restore to a specific database
DATABASE_RESTORE_URL=postgresql://user:pass@host/target_db ./scripts/restore.sh

# Restore specific backup file
DATABASE_RESTORE_URL=postgresql://user:pass@host/target_db \
BACKUP_FILE=backups/backup_20250112_143022.dump \
./scripts/restore.sh
```

**⚠️ WARNING:** Restore will **OVERWRITE ALL DATA** in the target database!

**Safety Checklist:**
1. ✅ Verify backup file exists and is recent
2. ✅ Create a new Neon database for restore testing
3. ✅ Never restore directly to production without testing
4. ✅ Confirm target database URL is correct

### Monthly Restore Drill (Required)
**Purpose:** Validate that backups are recoverable

**Steps:**
1. Create a new Neon database: https://console.neon.tech/
2. Copy the connection string (direct, not pooled)
3. Restore latest backup:
   ```bash
   DATABASE_RESTORE_URL=postgresql://... ./scripts/restore.sh
   ```
4. Boot the app against restored database:
   ```bash
   DATABASE_URL=postgresql://... npm run dev
   ```
5. **Verify:** Login to admin dashboard, check data integrity
6. **Document:** Screenshot successful login, note restore time in runbook

**Evidence Required:**
- ✅ Restore script output showing success
- ✅ Screenshot of app running on restored database
- ✅ Timestamp of drill in this document

**Last Restore Drill:**
- Date: [TBD]
- Backup Used: [TBD]
- Restore Time: [TBD]
- Status: [TBD]

---

## 📊 RTO/RPO Targets

| Metric | Target | Notes |
|--------|--------|-------|
| **RPO** (Recovery Point Objective) | < 24 hours | Daily backups at 2 AM UTC |
| **RTO** (Recovery Time Objective) | < 2 hours | Time to restore and validate |

**Recovery Steps:**
1. Identify failure time and last good backup (15 min)
2. Create new Neon database if needed (5 min)
3. Restore backup (20-40 min depending on size)
4. Update `DATABASE_URL` in production (5 min)
5. Restart application and validate (10 min)
6. Notify stakeholders (10 min)

---

## 🔍 Backup Validation

### Check Backup Integrity
```bash
# List all backups with sizes
ls -lh backups/

# Verify backup file is readable
pg_restore --list backups/backup_YYYYMMDD_HHMMSS.dump | head -n 20
```

### Backup Retention Policy
- **Local Storage:** 7 days (automatically cleaned)
- **Cloud Storage (S3):** 30 days (if configured)
- **Critical Backups:** Manually archive before major releases

---

## 🚨 Emergency Contact & Escalation

**Database Issues:**
1. Check Neon status: https://neon.tech/status
2. Review backup logs: `ls -lt backups/`
3. Contact: [Add emergency contact]

**Backup Failures:**
1. Check `DATABASE_URL` is set correctly
2. Verify network connectivity to Neon
3. Ensure `pg_dump` is installed: `which pg_dump`

---

## 📝 Backup Script Reference

**Environment Variables:**
- `DATABASE_URL` - Source database for backup
- `DATABASE_RESTORE_URL` - Target database for restore
- `BACKUP_FILE` - Specific backup to restore (optional, defaults to latest)

**Files:**
- `scripts/backup.sh` - Backup automation
- `scripts/restore.sh` - Restore automation
- `backups/` - Local backup storage (git-ignored)

**Dependencies:**
- `pg_dump` (PostgreSQL client)
- `pg_restore` (PostgreSQL client)

---

## ✅ Post-Restore Checklist

After restoring a backup, verify:

- [ ] Admin login works (admin@worknovas.com)
- [ ] Jobs are visible on /jobs page
- [ ] Application submissions load
- [ ] AI scoring works (test with sample resume)
- [ ] Stripe integration connected
- [ ] No database connection errors in logs

---

## 📚 Additional Resources
- **Neon Backups Documentation:** https://neon.com/docs/manage/backups
- **PostgreSQL pg_dump Guide:** https://www.postgresql.org/docs/current/app-pgdump.html
- **Internal Runbooks:** See `docs/runbooks/`
