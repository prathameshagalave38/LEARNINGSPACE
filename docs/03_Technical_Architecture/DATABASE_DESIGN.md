# Database Design — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Database Design (MongoDB) |
| **Project Name** | Learning Space |
| **Document ID** | DOC-ARC-004 |
| **Version** | 1.0.0 |
| **Status** | Proposed (Pending Owner Approval) |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md), [API_DOCUMENTATION.md](API_DOCUMENTATION.md), [CONTENT_METADATA_SCHEMA.md](../04_Content_Management/CONTENT_METADATA_SCHEMA.md) |

---

## 1. Design Principles & Atlas M0 Constraints

- **Database Engine:** MongoDB Atlas (M0 Free Tier initially: **512 MB** combined data + index limit).
- **ID Strategy:** Use MongoDB `ObjectId` as `_id` internally, serialized as string `id` in API responses, alongside human-readable `slug` / `code` fields for SEO URLs.
- **Naming Conventions:** `snake_case` for all collection names and document fields.
- **No Raw Binaries in DB:** PDFs are never stored in GridFS or BSON documents; only storage references (`file_id` or `object_key`) and metadata are stored.

---

## 2. Collection Evaluation (Separate vs. Embedded)

| Entity | Decision | Rationale |
| :--- | :--- | :--- |
| `branches` | Separate Collection | Small (~7–15 docs), referenced by subjects and resources; configuration-driven. |
| `schemes` | Separate Collection | Small (~2–5 docs: K-Scheme, I-Scheme); enables scheme isolation. |
| `subjects` | Separate Collection | Hundreds of docs; queried independently and in search. |
| `resources` | Separate Collection | Thousands of docs (~1,418+); independently paginated, filtered, and audited. |
| `resource_reports` | Separate Collection | Grows over time with user broken-link/missing-paper reports. |
| `users` (Phase 3) | Separate Collection | Authentication, roles, account status. |
| `bookmarks` (Phase 4) | Separate Collection | Prevents unbounded array growth inside `users` documents. |
| `audit_logs` (Phase 2) | Separate Collection | Immutable admin action history with TTL/archival option for M0 space management. |

*(Semesters 1–6 and Resource Categories are modeled as validated enum/config fields or lightweight embedded/config structures rather than bloated join tables.)*

---

## 3. Collection Schemas

### 3.1 `branches`
- **Fields:** `_id` (ObjectId), `code` (string, required, unique, e.g. `"CO"`), `name` (string, required), `slug` (string, required, unique), `program` (string, default `"diploma"`), `display_order` (int, default `0`), `is_active` (bool, default `true`), `created_at` (datetime), `updated_at` (datetime).
- **Indexes:** Unique on `code`, unique on `slug`, compound on `(is_active, display_order)`.

```json
{
  "_id": "676d0001a1b2c3d4e5f60001",
  "code": "CO",
  "name": "Computer Engineering",
  "slug": "computer-engineering",
  "program": "diploma",
  "display_order": 1,
  "is_active": true,
  "created_at": "2026-12-26T10:00:00Z",
  "updated_at": "2026-12-26T10:00:00Z"
}
```

### 3.2 `schemes`
- **Fields:** `_id`, `code` (string, unique, e.g. `"K"`, `"I"`), `name` (string, e.g. `"K-Scheme"`), `slug` (string, unique), `description` (string, optional), `is_active` (bool, default `true`), `created_at`, `updated_at`.
- **Indexes:** Unique on `code`, unique on `slug`.

### 3.3 `subjects`
- **Fields:** `_id`, `subject_code` (string, required, e.g. `"313302"`), `name` (string, required), `slug` (string, required), `branch_id` (ObjectId, ref `branches`, required), `scheme_id` (ObjectId, ref `schemes`, required), `semester` (int, 1–6, required), `academic_year` (int, 1–3, optional), `is_active` (bool, default `true`), `created_at`, `updated_at`.
- **Indexes:**
  - Unique compound: `(scheme_id, branch_id, subject_code)`
  - Query index: `(branch_id, scheme_id, semester, is_active)`
  - Text index: `(name, subject_code)` for search.

### 3.4 `resources`
- **Fields:** `_id`, `title` (string, required), `branch_id` (ObjectId), `scheme_id` (ObjectId), `semester` (int, 1–6), `subject_id` (ObjectId, ref `subjects`), `subject_code` (string, denormalized for fast search), `category` (enum: `syllabus`, `notes`, `pyq`, `model_answer`, `practical_manual`, `assignment`, `other`), `exam_year` (int, optional, e.g. `2024`), `exam_session` (enum: `winter`, `summer`, `none`, default `"none"`), `file_format` (string, default `"pdf"`), `file_size_bytes` (int, optional), `storage_provider` (enum: `gdrive`, `r2`), `storage_ref` (string, required — Drive `file_id` or R2 `object_key`), `source` (string, e.g. `"MSBTE Official"`, `"Learning Space"`), `copyright_status` (enum: `public_board`, `original`, `licensed`, `pending_review`), `verification_status` (enum: `verified`, `unverified`, `broken`), `status` (enum: `published`, `draft`, `archived`), `created_at`, `updated_at`.
- **Indexes:**
  - Query index: `(subject_id, category, status, exam_year, exam_session)`
  - Unique compound: `(storage_provider, storage_ref)` (prevents duplicate file registration)
  - Text index on `title`, `subject_code`.

### 3.5 `resource_reports`
- **Fields:** `_id`, `resource_id` (ObjectId, optional), `subject_id` (ObjectId, optional), `report_type` (enum: `broken_link`, `wrong_metadata`, `missing_resource`), `description` (string, max 500 chars), `reporter_ip_hash` (string, hashed for privacy), `status` (enum: `open`, `in_review`, `resolved`, `dismissed`), `created_at`, `resolved_at` (optional).
- **Indexes:** `(status, created_at)`.

### 3.6 `users` (Phase 3)
- **Fields:** `_id`, `name` (string), `email` (string, unique, lowercase), `password_hash` (string, Argon2id), `role` (enum: `student`, `content_manager`, `admin`), `is_verified` (bool, default `false`), `status` (enum: `active`, `suspended`), `created_at`, `updated_at`.
- **Indexes:** Unique on `email`.

### 3.7 `audit_logs` (Phase 2)
- **Fields:** `_id`, `actor_id` (ObjectId), `action` (string, e.g. `"resource.create"`), `target_collection` (string), `target_id` (ObjectId), `metadata` (object, non-sensitive summary), `created_at` (datetime).
- **Indexes:** `(created_at)` with optional TTL index if storage conservation is needed on M0.

---

## 4. Pagination & Data Integrity

- **Pagination:** Use `page` and `limit` (capped at `max=50`) with total count or cursor-based pagination for large lists.
- **Validation:** Enforce schema rules in FastAPI Pydantic models **and** optional MongoDB JSON Schema `$jsonSchema` validators.
- **Security:** Never return `password_hash` or internal storage credentials in API projections.
