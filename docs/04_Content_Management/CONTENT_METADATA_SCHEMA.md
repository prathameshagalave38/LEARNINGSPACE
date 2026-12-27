# Content Metadata Schema — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Content Metadata Schema |
| **Project Name** | Learning Space |
| **Document ID** | DOC-CNT-006 |
| **Version** | 1.0.0 |
| **Status** | Proposed (Aligned with DATABASE_DESIGN.md) |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [DATABASE_DESIGN.md](../03_Technical_Architecture/DATABASE_DESIGN.md), [CONTENT_UPLOAD_GUIDELINES.md](CONTENT_UPLOAD_GUIDELINES.md) |

---

## 1. Canonical Resource Metadata Schema

This schema aligns directly with the `resources` collection in [DATABASE_DESIGN.md](../03_Technical_Architecture/DATABASE_DESIGN.md).

| Field Name | Type | Required | Validation / Enum | Description |
| :--- | :--- | :---: | :--- | :--- |
| `id` (`_id`) | ObjectId / String | Yes | Auto-generated | Unique Resource ID. |
| `title` | String | Yes | 3–200 chars | Human-readable resource title. |
| `branch_id` | ObjectId | Yes | Must exist in `branches` | Parent engineering branch. |
| `scheme_id` | ObjectId | Yes | Must exist in `schemes` | Parent scheme (`K-Scheme` / `I-Scheme`). |
| `semester` | Integer | Yes | `1` to `6` | Target semester. |
| `subject_id` | ObjectId | Yes | Must exist in `subjects` | Parent subject reference. |
| `subject_code` | String | Yes | Alphanumeric (e.g. `313302`) | Denormalized subject code for search/indexing. |
| `category` | String (Enum) | Yes | `syllabus`, `notes`, `pyq`, `model_answer`, `practical_manual`, `assignment`, `other` | Resource category. |
| `exam_year` | Integer | Conditional | `2015`–`2030` | Required for `pyq` and `model_answer`. |
| `exam_session` | String (Enum) | Yes | `winter`, `summer`, `none` | Exam session (`none` for non-exam resources). |
| `file_format` | String | Yes | `"pdf"` | File format (PDF in Phase 1). |
| `file_size_bytes` | Integer | No | `> 0` | File size in bytes. |
| `storage_provider` | String (Enum) | Yes | `gdrive`, `r2` | Hybrid storage backend. |
| `storage_ref` | String | Yes | Unique per provider | Google Drive `file_id` or Cloudflare R2 `object_key`. |
| `source` | String | Yes | Max 100 chars | Origin (e.g., `"MSBTE Official"`, `"Learning Space"`). |
| `copyright_status` | String (Enum) | Yes | `public_board`, `original`, `licensed`, `pending_review` | Rights classification. |
| `verification_status` | String (Enum) | Yes | `verified`, `unverified`, `broken` | Technical & academic verification state. |
| `status` | String (Enum) | Yes | `published`, `draft`, `archived` | Publication visibility. |
| `created_at` | DateTime (UTC) | Yes | ISO-8601 | Creation timestamp. |
| `updated_at` | DateTime (UTC) | Yes | ISO-8601 | Last modification timestamp. |
