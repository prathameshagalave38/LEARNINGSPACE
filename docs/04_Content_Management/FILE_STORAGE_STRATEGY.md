# File Storage Strategy — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | File Storage Strategy |
| **Project Name** | Learning Space |
| **Document ID** | DOC-CNT-003 |
| **Version** | 1.0.0 |
| **Status** | Draft (Hybrid Strategy Confirmed; Delivery Mode Pending Approval) |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [SYSTEM_ARCHITECTURE.md](../03_Technical_Architecture/SYSTEM_ARCHITECTURE.md), [INTEGRATIONS.md](../03_Technical_Architecture/INTEGRATIONS.md), [OPEN_QUESTIONS.md](../01_Project_Overview/OPEN_QUESTIONS.md) |

---

## 1. Confirmed Staged Hybrid Storage Strategy

Learning Space uses **two** storage providers at launch—and **explicitly excludes** Amazon S3 and Supabase Storage unless a genuine future requirement arises:

1. **Google Drive:** Collected MSBTE study materials, previous year question papers, model answer papers, and other collected PDFs (~1,418 files / ~225.70 MB initial planning estimate).
2. **Cloudflare R2:** Self-created educational notes, personal notes, and platform-managed files.

---

## 2. Google Drive Architecture

- **Folder Organization (Recommended):** Mirror the academic hierarchy in a dedicated Shared Folder / Shared Drive:
  `Learning-Space-MSBTE / {BranchCode} / {Scheme} / Sem-{N} / {SubjectCode} / {Category} /`
- **Access & Permissions:**
  - Create a Google Cloud **Service Account** and share the root `Learning-Space-MSBTE` folder with the service account email (`...@developer.gserviceaccount.com`) with **Viewer** (or Content Manager for Phase 2) permissions.
  - Service accounts do not have personal Drive storage quota; sharing from the owner's 5 TB account avoids quota issues.
- **Metadata & References:** Store only the immutable Google Drive `file_id` in MongoDB `resources.storage_ref` (never rely solely on mutable folder paths).
- **Delivery Options (Decision Pending in `OPEN_QUESTIONS.md`):**
  - *Option A (Recommended for MVP):* Backend returns controlled Drive preview/download URLs (`webViewLink` / `webContentLink`) for link-shared public MSBTE PDFs. Zero backend bandwidth cost.
  - *Option B (Backend Proxy):* Backend streams via `files.get?alt=media` (5 quota units/request). Keeps files private in Drive, but consumes backend server bandwidth and egress.
- **Limitations & Reliability:** Google Drive is **not a production CDN**. High concurrent downloads can trigger HTTP `429`/`403` rate limits. Implement exponential backoff with jitter on API calls and scheduled link-health checks.

---

## 3. Cloudflare R2 Architecture

- **Bucket Structure:** Single private bucket (e.g., `learning-space-notes-prod`) with structured object keys:
  `{branch_code}/{scheme}/sem-{semester}/{subject_code}/{category}/{uuid}_{sanitized_filename}.pdf`
- **Access & Security:**
  - Bucket remains **private** (no public bucket listing).
  - Backend uses `boto3` (S3-compatible endpoint `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`, region `auto`) to generate **AWS SigV4 presigned `GetObject` URLs** with short expiry (e.g., **600 seconds / 10 minutes**).
  - Zero egress fees; 10 GB/mo storage + 10M Class A + 10M Class B requests free per month.
- **Upload Flow (Phase 2):** Admin uploads PDF to FastAPI → FastAPI validates MIME/magic bytes/size → FastAPI uploads to R2 via `PutObject` → saves `object_key` in MongoDB.

---

## 4. Failure Handling & Future Migration

- **Failure Handling:** If R2 or Drive fails, backend catches provider exceptions, logs `request_id` and `resource_id`, and returns `502`/`503` without exposing credentials.
- **Future Migration:** Because `storage_provider` and `storage_ref` are abstracted per resource in MongoDB, migrating high-traffic MSBTE PDFs from Google Drive to Cloudflare R2 later requires only copying the file and updating `storage_provider`/`storage_ref`—with zero frontend URL changes.
