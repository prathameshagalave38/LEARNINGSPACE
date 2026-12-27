# Disaster Recovery Plan — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Disaster Recovery Plan |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OPS-007 |
| **Version** | 1.0.0 |
| **Status** | Proposed (RTO/RPO Pending Owner Approval) |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [BACKUP_STRATEGY.md](BACKUP_STRATEGY.md), [MONITORING.md](MONITORING.md), [SECURITY.md](../03_Technical_Architecture/SECURITY.md) |

---

## 1. Recovery Objectives (Proposed — Pending Approval)

- **RPO (Recovery Point Objective):** ≤ **24 hours** (via daily `mongodump` metadata backups).
- **RTO (Recovery Time Objective):** ≤ **4 hours** for core public catalog restoration.

---

## 2. Major Failure Scenarios & Procedures

| Scenario | Priority | Recovery Procedure |
| :--- | :---: | :--- |
| **MongoDB Atlas Failure / Data Corruption** | P0 | Provision new Atlas cluster (or restore DB), run `mongorestore` from latest encrypted backup in R2, update `MONGODB_URI`, verify `/api/v1/health`. |
| **Credential Compromise (JWT / R2 / Drive / DB)** | P0 | Immediately revoke compromised keys in Atlas / Cloudflare R2 / Google Cloud IAM; rotate `JWT_SECRET_KEY` (invalidating all sessions); update host env vars; audit `audit_logs`. |
| **Google Drive Outage or Quota Exhaustion** | P1 | Enable maintenance/degraded notice for Drive-backed PDFs while R2-hosted notes remain online; check Drive API quotas; migrate critical papers to R2 if prolonged. |
| **Backend Hosting Provider Outage** | P1 | Redeploy stateless FastAPI Docker image to backup provider (e.g., Render/Fly.io/Cloud Run) using documented env vars and update DNS/Vercel `VITE_API_BASE_URL`. |
| **Cloudflare R2 Outage** | P1 | Wait for Cloudflare recovery; if permanent, restore self-created notes from offline/local backup to a new bucket. |
