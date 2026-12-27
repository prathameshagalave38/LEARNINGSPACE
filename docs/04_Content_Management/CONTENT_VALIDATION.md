# Content Validation Process — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Content Validation |
| **Project Name** | Learning Space |
| **Document ID** | DOC-CNT-005 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [CONTENT_UPLOAD_GUIDELINES.md](CONTENT_UPLOAD_GUIDELINES.md), [CONTENT_METADATA_SCHEMA.md](CONTENT_METADATA_SCHEMA.md), [MAINTENANCE.md](../06_Deployment_And_Operations/MAINTENANCE.md) |

---

## 1. Validation Gates

Every resource must pass **automated** and **editorial** validation before `status` transitions from `draft` to `published`:

### 1.1 Automated Technical Validation
- **Metadata Completeness:** Required fields (`title`, `branch_id`, `scheme_id`, `semester`, `subject_id`, `category`, `storage_provider`, `storage_ref`) present and valid.
- **Session Rule:** If `category` is `pyq` or `model_answer`, `exam_year` and `exam_session` (`winter` or `summer`) must be non-empty.
- **File Integrity (R2 Uploads):** Verify `%PDF-` magic bytes, non-zero file size, and ≤ 25 MB limit.
- **Drive Reference Check:** Query Google Drive API `files.get(fileId, fields="id,mimeType,trashed,size")` to confirm the file exists, is `application/pdf`, and is not trashed.
- **Duplicate Check:** Reject duplicate `(storage_provider, storage_ref)` or warn on duplicate `(subject_id, category, exam_year, exam_session)`.

### 1.2 Editorial / Academic Validation
- **Scheme & Subject Match:** Confirm the PDF header/cover page matches the tagged `subject_code` and `scheme` (K-Scheme vs. I-Scheme).
- **Readability:** Spot-check that pages are legible, not password-protected, and not corrupted/blank scans.
- **Source & Copyright:** Confirm `source` and `copyright_status` are accurately set.

---

## 2. Ongoing Link-Health & Accuracy Maintenance

- **Scheduled Link Verification:** Periodic background check (e.g., weekly via GitHub Actions/cron) verifies Drive `file_id`s and R2 `object_key`s.
- **Broken Link Handling:** Any resource failing upstream verification is flagged `verification_status = "broken"` and surfaced in the Admin Reports queue for replacement or archival.
- **User Reports:** Student-submitted `resource_reports` trigger admin review of wrong metadata or unreadable files.
