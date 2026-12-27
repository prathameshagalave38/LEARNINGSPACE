# API Documentation (Proposed) — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | REST API Specification |
| **Project Name** | Learning Space |
| **Document ID** | DOC-ARC-005 |
| **Version** | 1.0.0 |
| **Status** | Proposed (No APIs implemented yet) |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [DATABASE_DESIGN.md](DATABASE_DESIGN.md), [AUTHENTICATION.md](AUTHENTICATION.md), [AUTHORIZATION_AND_ROLES.md](AUTHORIZATION_AND_ROLES.md) |

---

## 1. Conventions & Versioning

- **Base URL:** `/api/v1`
- **Content-Type:** `application/json` (except multipart file uploads to R2 in Phase 2).
- **Standard Error Envelope:**
```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Subject with code 999999 was not found.",
    "details": null,
    "request_id": "req_8f2a9c10"
  }
}
```
- **HTTP Status Codes:** `200 OK`, `201 Created`, `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `422 Unprocessable Entity`, `429 Too Many Requests`, `502 Bad Gateway`, `503 Service Unavailable`.

---

## 2. Public Discovery Endpoints (Phase 1)

### `API-001`: `GET /api/v1/health`
- **Purpose:** Service & MongoDB ping check.
- **Auth:** Public.
- **Response (`200`):** `{"status": "ok", "database": "connected"}`

### `API-002`: `GET /api/v1/branches`
- **Purpose:** List all active engineering branches ordered by `display_order`.
- **Auth:** Public.
- **Response (`200`):**
```json
{
  "items": [
    {"id": "676d...", "code": "CO", "name": "Computer Engineering", "slug": "computer-engineering"}
  ]
}
```

### `API-003`: `GET /api/v1/schemes`
- **Purpose:** List active academic schemes (e.g., K-Scheme, I-Scheme).
- **Auth:** Public.

### `API-004`: `GET /api/v1/subjects`
- **Purpose:** List subjects filtered by branch, scheme, and semester.
- **Query Params:** `branch` (slug/id, required), `scheme` (slug/id, required), `semester` (int 1–6, optional), `page` (default 1), `limit` (default 20, max 50).
- **Response (`200`):** Paginated list of subjects (`id`, `subject_code`, `name`, `slug`, `semester`).

### `API-005`: `GET /api/v1/resources`
- **Purpose:** List published resources for a subject with optional category/year/session filters.
- **Query Params:** `subject_id` (required), `category` (optional), `exam_year` (optional), `exam_session` (`winter`/`summer`, optional), `page`, `limit`.

### `API-006`: `GET /api/v1/resources/{resource_id}/access`
- **Purpose:** Obtain a controlled PDF view/download URL.
- **Auth:** Public (Phase 1; subject to [OPEN_QUESTIONS.md](../01_Project_Overview/OPEN_QUESTIONS.md)).
- **Response (`200`):**
```json
{
  "resource_id": "676d...",
  "storage_provider": "r2",
  "access_url": "https://<account>.r2.cloudflarestorage.com/...",
  "expires_in_seconds": 600
}
```
- **Errors:** `404` if unpublished/missing; `502`/`503` if upstream storage fails.

### `API-007`: `GET /api/v1/search`
- **Purpose:** Search subjects and resources by keyword or subject code.
- **Query Params:** `q` (string, 1–100 chars, required), `branch`, `scheme`, `semester`, `category`, `page`, `limit`.

### `API-008`: `POST /api/v1/reports`
- **Purpose:** Submit a broken-link or missing-resource report.
- **Rate Limit:** Strict per-IP rate limit (e.g., 5/min).
- **Body:** `{"resource_id": "...", "report_type": "broken_link", "description": "PDF returns 404"}`
- **Response (`201`):** `{"id": "...", "status": "open"}`

---

## 3. Admin & Content Management Endpoints (Phase 2)

*(All require `Authorization: Bearer <token>` and role `admin` or `content_manager`.)*

- `API-009`: `POST /api/v1/admin/branches` / `PATCH /api/v1/admin/branches/{id}` (Admin only)
- `API-010`: `POST /api/v1/admin/subjects` / `PATCH /api/v1/admin/subjects/{id}`
- `API-011`: `POST /api/v1/admin/resources/r2-upload` — Multipart PDF upload to Cloudflare R2 + metadata creation.
- `API-012`: `POST /api/v1/admin/resources/gdrive-link` — Register & verify Google Drive `file_id` + metadata.
- `API-013`: `PATCH /api/v1/admin/resources/{id}` — Update metadata, verification status, or archive.
- `API-014`: `GET /api/v1/admin/reports` & `PATCH /api/v1/admin/reports/{id}` — Review and resolve user reports.

---

## 4. Authentication Endpoints (Phase 3)

- `API-015`: `POST /api/v1/auth/register` — Create student account + send verification email.
- `API-016`: `POST /api/v1/auth/verify-email` — Verify email token.
- `API-017`: `POST /api/v1/auth/login` — Issue Access JWT + HttpOnly Refresh Cookie.
- `API-018`: `POST /api/v1/auth/refresh` — Rotate refresh token and issue new Access JWT.
- `API-019`: `POST /api/v1/auth/logout` — Revoke refresh token / clear cookie.
- `API-020`: `POST /api/v1/auth/forgot-password` & `POST /api/v1/auth/reset-password`.
