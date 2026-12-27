# Acceptance Criteria — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Acceptance Criteria |
| **Project Name** | Learning Space |
| **Document ID** | DOC-REQ-005 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [FRD.md](FRD.md), [USER_STORIES.md](USER_STORIES.md), [TEST_CASES.md](../05_Quality_Assurance/TEST_CASES.md) |

---

### AC-001: Hierarchical Navigation (Positive)
- **Given** active branches, schemes, and semesters exist in the database,
- **When** a user requests `/api/v1/branches/{branch_slug}/schemes/{scheme_slug}/semesters/{sem}/subjects`,
- **Then** the API returns HTTP 200 with only active subjects matching that exact branch, scheme, and semester.

### AC-002: Invalid Hierarchy Route (Negative)
- **Given** a non-existent branch slug `unknown-branch`,
- **When** a user requests `/api/v1/branches/unknown-branch/schemes`,
- **Then** the API returns HTTP 404 with the standard error envelope (`error.code = "NOT_FOUND"`).

### AC-003: Configuration-Driven Branch Creation & Duplicate Check
- **Given** an authenticated admin and an existing branch with `code = "CO"`,
- **When** the admin attempts to create another branch with `code = "CO"`,
- **Then** the API rejects the request with HTTP 409 Conflict and does not create a duplicate record.

### AC-004: Scheme Isolation
- **Given** subjects exist under both `K-Scheme` and `I-Scheme` for branch `CO`,
- **When** a user queries subjects for `K-Scheme`,
- **Then** zero `I-Scheme` subjects or resources are included in the response.

### AC-005: Resource Filtering by Category, Year, and Session
- **Given** a subject has PYQs for Winter 2024 and Summer 2025,
- **When** a user filters by `category=pyq&session=Winter&year=2024`,
- **Then** only matching Winter 2024 PYQ records are returned.

### AC-006: Cloudflare R2 Presigned URL Delivery
- **Given** a published resource with `storage_provider = "r2"`,
- **When** a user requests `/api/v1/resources/{id}/access`,
- **Then** the backend returns a valid, time-limited presigned URL without exposing R2 secret keys.

### AC-007: Upstream Storage Failure Handling
- **Given** a resource whose Google Drive file ID is deleted or inaccessible,
- **When** the backend attempts to verify/serve the file,
- **Then** the system logs the failure, flags the resource for review, and returns HTTP 502/503 with a user-friendly message.

### AC-008: Keyword & Subject Code Search
- **Given** a subject with code `313302` exists,
- **When** a user searches `q=313302`,
- **Then** the matching subject and its associated resources appear in the paginated response with HTTP 200.

### AC-009: User Registration & Duplicate Email (Phase 3)
- **Given** a user already registered with `student@example.com`,
- **When** a new registration request uses `student@example.com`,
- **Then** the API returns HTTP 409 Conflict and does not leak account details.

### AC-010: Login Rate Limiting (Phase 3)
- **Given** a user exceeds the allowed failed login attempts (e.g., 5 attempts/minute),
- **When** another login request is sent from the same IP/account,
- **Then** the API returns HTTP 429 Too Many Requests with a `Retry-After` header.

### AC-011: Password Reset Token Expiry (Phase 3)
- **Given** an expired password reset token,
- **When** a user submits a password reset request with that token,
- **Then** the API rejects the request with HTTP 400/401 and leaves the password unchanged.

### AC-012: Admin Authorization Enforcement (Phase 2)
- **Given** a regular student (or unauthenticated guest),
- **When** they send `POST /api/v1/admin/resources`,
- **Then** the backend rejects the request with HTTP 401 (unauthenticated) or HTTP 403 (insufficient role).

### AC-013: PDF Upload Validation (Phase 2)
- **Given** an admin attempts to upload a `.exe` or renamed `.txt` file as a PDF,
- **When** the backend inspects MIME type and magic bytes (`%PDF-`),
- **Then** the upload is rejected with HTTP 422 Unprocessable Entity before writing to Cloudflare R2.

### AC-014: Broken Link Report Rate Limit
- **Given** a user submits a broken-link report for a valid resource,
- **When** the same IP submits excessive reports beyond the rate limit,
- **Then** subsequent requests are rejected with HTTP 429.

### AC-015: Standardized Error Envelope
- **Given** any 4xx or 5xx error occurs in the FastAPI backend,
- **When** the response is serialized,
- **Then** it contains `error.code`, `error.message`, and `request_id`, with zero raw stack traces in production mode.
