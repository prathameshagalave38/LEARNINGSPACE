# External Integrations — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | External Integrations |
| **Project Name** | Learning Space |
| **Document ID** | DOC-ARC-009 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md), [FILE_STORAGE_STRATEGY.md](../04_Content_Management/FILE_STORAGE_STRATEGY.md), [ENVIRONMENT_VARIABLES.md](../06_Deployment_And_Operations/ENVIRONMENT_VARIABLES.md) |

---

## 1. Integration Summary

| Service | Phase | Purpose | Auth Method |
| :--- | :---: | :--- | :--- |
| **MongoDB Atlas** | Phase 1 | Primary metadata, taxonomy, users, and audit database | SCRAM-SHA-256 connection string (`MONGODB_URI`) |
| **Google Drive API v3** | Phase 1 | Metadata verification & delivery for MSBTE PDFs | Google Cloud Service Account (JSON credentials) |
| **Cloudflare R2** | Phase 1 | Storage & presigned URL delivery for self-created notes | S3-compatible Access Key ID & Secret Access Key |
| **Vercel** | Phase 1 | Frontend build, CDN, and static/SSG hosting | GitHub OAuth / Vercel Project |
| **Backend Host (TBD)** | Phase 1 | FastAPI ASGI runtime | Provider CLI / GitHub integration |
| **Google Search Console** | Phase 1 | Sitemap submission, indexing, and Soft 404 monitoring | DNS TXT / HTML verification |
| **Transactional Email (TBD)** | Phase 3 | Email verification & password reset delivery | API Key (e.g., Resend / Brevo) |
| **Google Analytics (Optional)** | Phase 1+ | Traffic & discovery metrics (subject to privacy/consent) | Measurement ID |

---

## 2. Detailed Integration Specifications

### 2.1 MongoDB Atlas (M0 Free Tier)
- **Data Exchanged:** BSON documents for taxonomy, resources, reports, users, logs.
- **Limits:** 512 MB storage, 500 connections, 100 CRUD ops/sec, 30-day inactivity pause.
- **Failure Handling:** Connection pool bounded (`max_pool_size=20–50`); health check `/api/v1/health` reports DB status; transient network errors retried safely on reads.

### 2.2 Google Drive API v3
- **Data Exchanged:** File metadata (`id`, `name`, `mimeType`, `size`, `webViewLink`, `webContentLink`) and optionally binary stream (`files.get?alt=media`).
- **Permissions:** Service Account has no personal storage quota; target Drive folders/Shared Drive must be explicitly shared with the Service Account email.
- **Quotas:** 1,000,000 quota units/min per project; 325,000 quota units/min per user (`files.get?alt=media` = 5 units).
- **Failure Handling:** Truncated exponential backoff with jitter on HTTP `429`/`403` rate limits; mark resource `verification_status = "broken"` if `404` returned.

### 2.3 Cloudflare R2
- **Data Exchanged:** PDF uploads (`PutObject`), presigned download URLs (`GetObject`, 1s–7d max; recommended 600s), object deletion (`DeleteObject`).
- **Endpoint:** `https://<ACCOUNT_ID>.r2.cloudflarestorage.com` with region `auto`.
- **Quotas (Free Tier):** 10 GB/mo storage, 10M Class A ops/mo, 10M Class B ops/mo, \$0.00 egress.
- **Security:** Bucket-scoped API token; private bucket with zero public listing.

### 2.4 Transactional Email Service (Phase 3 — TBD)
- **Purpose:** Send verification links and password reset tokens.
- **Failure Handling:** Catch provider HTTP errors, log without leaking tokens, return clear retry guidance to user.
