# Backup Strategy — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Backup Strategy |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OPS-003 |
| **Version** | 1.0.0 |
| **Status** | Proposed (Pending Owner Approval) |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [DISASTER_RECOVERY.md](DISASTER_RECOVERY.md), [MAINTENANCE.md](MAINTENANCE.md), [DATABASE_DESIGN.md](../03_Technical_Architecture/DATABASE_DESIGN.md) |

---

## 1. MongoDB Atlas Backup

- **M0 Free Tier Constraint:** MongoDB Atlas M0 does **not** include automated Cloud Backups/Continuous Snapshots (available on paid M10+ tiers).
- **Proposed MVP Strategy:** Run a scheduled `mongodump` (via GitHub Actions cron or secure admin script) daily/weekly, compress with `gzip`, encrypt, and store in a separate private R2 backup prefix (`backups/mongo/YYYY-MM-DD.gz`) with 30-day retention.
- **Verification:** Perform a quarterly test restore into a local/staging MongoDB instance to verify archive integrity.

## 2. Google Drive Backup & Recovery

- Maintain clean folder structure under `Learning-Space-MSBTE` and keep a local/offline archive or secondary Drive copy of the ~225.70 MB initial PDF collection.
- Rely on Google Drive Trash (30-day retention) for accidental deletions, plus periodic metadata export of `file_id` mappings from MongoDB.

## 3. Cloudflare R2 Backup

- Enable **Object Versioning** (or maintain a secondary local/offline sync of self-created notes) so accidental overwrites or deletions of original notes can be recovered.
