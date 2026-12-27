# Functional Requirements Document (FRD) — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Functional Requirements Document |
| **Project Name** | Learning Space |
| **Document ID** | DOC-REQ-001 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [PRD.md](../01_Project_Overview/PRD.md), [SRS.md](SRS.md), [USER_STORIES.md](USER_STORIES.md), [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md), [REQUIREMENTS_TRACEABILITY.md](REQUIREMENTS_TRACEABILITY.md) |

---

## 1. Module: Public Resource Discovery

### FR-001: Hierarchical Resource Browsing
- **Description:** The system shall allow visitors to browse educational resources sequentially through the hierarchy: Program → Branch → Scheme → Semester → Subject → Resource Category → Resource List.
- **Actor:** Guest Visitor / Student.
- **Preconditions:** Active taxonomy records exist in MongoDB.
- **Main Behavior:** User selects a branch, then scheme (e.g., K-Scheme or I-Scheme), then semester (1–6), then subject, and views available resources grouped by category.
- **Alternative Behavior:** User jumps directly via a deep link (e.g., `/branches/co/k-scheme/sem-3/313302`).
- **Error Behavior:** If a requested slug/ID does not exist or is inactive, return HTTP 404 with a structured not-found response.
- **Priority:** P0 (Phase 1).
- **Dependencies:** FR-002, FR-003, FR-004, FR-005.
- **Acceptance Reference:** AC-001, AC-002.

---

## 2. Module: Branch, Scheme, Semester & Subject Management

### FR-002: Configuration-Driven Branch Management
- **Description:** The system shall store and serve engineering branches from configuration/database records without hardcoded branch lists in application code.
- **Actor:** System / Administrator (Phase 2).
- **Preconditions:** Admin authenticated (for writes); public read access for active branches.
- **Main Behavior:** Active branches (`code`, `name`, `slug`, `is_active`, `display_order`) are returned via API. Inactive branches are hidden from public navigation.
- **Error Behavior:** Attempting to create a duplicate branch `code` or `slug` returns HTTP 409 Conflict.
- **Priority:** P0 (Phase 1 read / Phase 2 write).
- **Dependencies:** MongoDB `branches` collection.
- **Acceptance Reference:** AC-003.

### FR-003: Scheme Management (K-Scheme & I-Scheme)
- **Description:** The system shall support multiple academic schemes (initially K-Scheme and I-Scheme) with scheme-specific metadata and semester/subject mappings.
- **Actor:** System / Administrator (Phase 2).
- **Preconditions:** Valid scheme record exists.
- **Main Behavior:** Resources and subjects are strictly scoped to a scheme so K-Scheme and I-Scheme materials are never mixed unintentionally.
- **Error Behavior:** Invalid scheme identifier returns HTTP 400 or 404.
- **Priority:** P0 (Phase 1 read / Phase 2 write).
- **Dependencies:** FR-002.
- **Acceptance Reference:** AC-004.

### FR-004: Semester & Academic Year Mapping
- **Description:** The system shall map semesters (Semesters 1–6 for diploma engineering) and optional academic years within each branch and scheme.
- **Actor:** Guest Visitor / Administrator.
- **Preconditions:** Branch and Scheme exist.
- **Main Behavior:** Filtering by branch and scheme returns valid semesters with subject counts.
- **Error Behavior:** Out-of-range semester number (<1 or >6 for standard diploma) fails validation (HTTP 422).
- **Priority:** P0 (Phase 1).
- **Dependencies:** FR-002, FR-003.
- **Acceptance Reference:** AC-001.

### FR-005: Subject Management
- **Description:** The system shall maintain subject records containing `subject_code`, `name`, `branch_id`, `scheme_id`, `semester`, and `is_active`.
- **Actor:** Guest Visitor (read) / Administrator (write).
- **Preconditions:** Valid parent branch, scheme, and semester.
- **Main Behavior:** Selecting a semester lists all active subjects for that branch, scheme, and semester.
- **Error Behavior:** Duplicate `(scheme_id, branch_id, subject_code)` returns HTTP 409 Conflict.
- **Priority:** P0 (Phase 1 read / Phase 2 write).
- **Dependencies:** FR-002, FR-003, FR-004.
- **Acceptance Reference:** AC-002.

---

## 3. Module: Educational Resource Management & PDF Access

### FR-006: Resource Listing & Metadata Filtering
- **Description:** The system shall list verified educational resources for a subject, filterable by `category` (Syllabus, Study Notes, Previous Year Question Papers, Model Answer Papers, Practical Manuals, Assignments, Other), `exam_year`, and `exam_session` (Winter/Summer).
- **Actor:** Guest Visitor / Student.
- **Preconditions:** Subject exists.
- **Main Behavior:** Returns paginated resource metadata (title, category, year, session, file size, verification status, storage provider).
- **Alternative Behavior:** If no resources exist for a category, return an empty list with a clear "Not yet available" indicator (supporting gap visibility).
- **Error Behavior:** Invalid filter parameters return HTTP 422.
- **Priority:** P0 (Phase 1).
- **Dependencies:** FR-005.
- **Acceptance Reference:** AC-005.

### FR-007: Hybrid PDF Access (Google Drive & Cloudflare R2)
- **Description:** The system shall provide controlled access to PDFs stored in Google Drive (MSBTE PDFs) and Cloudflare R2 (self-created notes) without exposing storage credentials.
- **Actor:** Guest Visitor / Student.
- **Preconditions:** Resource record exists with `status = published` and valid `storage_provider` + `storage_ref`.
- **Main Behavior:**
  - For **Cloudflare R2** objects: Backend generates a short-lived AWS SigV4 presigned `GetObject` URL (e.g., 5–15 minutes expiry) and returns it to the client.
  - For **Google Drive** files: Backend returns the mediated view/download URL (or streams via backend if proxy mode is approved in [OPEN_QUESTIONS.md](../01_Project_Overview/OPEN_QUESTIONS.md)).
- **Error Behavior:** If the upstream storage file is missing or unreachable, log the error, mark link health for review, and return HTTP 502/503 with a user-friendly message.
- **Priority:** P0 (Phase 1).
- **Dependencies:** INTEGRATIONS, FILE_STORAGE_STRATEGY.
- **Acceptance Reference:** AC-006, AC-007.

---

## 4. Module: Search and Filtering

### FR-008: Keyword & Subject Code Search
- **Description:** The system shall allow users to search resources and subjects by keyword, subject name, or subject code (e.g., `313302`, `22412`), with optional filters for branch, scheme, semester, and category.
- **Actor:** Guest Visitor / Student.
- **Preconditions:** Searchable index exists in MongoDB.
- **Main Behavior:** Returns ranked, paginated matching subjects and resources.
- **Alternative Behavior:** Empty query returns validation message or recent/popular subjects; zero matches return empty results cleanly.
- **Error Behavior:** Overly long query strings (>100 chars) or invalid pagination bounds return HTTP 422.
- **Priority:** P0 (Phase 1).
- **Dependencies:** FR-005, FR-006.
- **Acceptance Reference:** AC-008.

---

## 5. Module: Authentication & User Accounts (Phase 3)

### FR-009: Student Registration & Email Verification
- **Description:** Users shall be able to register with name, email, and password, and verify their email via a time-limited verification token.
- **Actor:** Guest Visitor.
- **Preconditions:** Email not already registered.
- **Main Behavior:** Password hashed with Argon2id/bcrypt; account created with `is_verified = false`; verification email dispatched.
- **Error Behavior:** Duplicate email returns HTTP 409; weak password returns HTTP 422; email service failure logs error and allows resend.
- **Priority:** P1 (Phase 3).
- **Dependencies:** Email integration.
- **Acceptance Reference:** AC-009.

### FR-010: Login, Logout & Password Reset
- **Description:** Verified users shall be able to log in, log out, and reset forgotten passwords via time-limited email tokens.
- **Actor:** Student / Administrator.
- **Preconditions:** Active, verified account (for login).
- **Main Behavior:** Validates credentials, issues auth tokens/session, enforces rate limiting on failed attempts.
- **Error Behavior:** Invalid credentials return HTTP 401 (generic message); exceeded rate limit returns HTTP 429.
- **Priority:** P1 (Phase 3).
- **Dependencies:** FR-009.
- **Acceptance Reference:** AC-010, AC-011.

---

## 6. Module: Admin Management & Content Administration (Phase 2)

### FR-011: Admin Resource Upload & Linking
- **Description:** Authenticated Admins and Content Managers shall be able to upload PDFs to Cloudflare R2 or register Google Drive file IDs with complete academic metadata.
- **Actor:** Administrator / Content Manager.
- **Preconditions:** Valid `admin` or `content_manager` role verified on backend.
- **Main Behavior:** Validates PDF MIME type, magic bytes (`%PDF-`), file size, and required metadata; persists record to MongoDB and records an audit log entry.
- **Error Behavior:** Non-PDF files or missing metadata return HTTP 422; unauthorized users receive HTTP 403 Forbidden.
- **Priority:** P1 (Phase 2).
- **Dependencies:** FR-002 to FR-006, RBAC.
- **Acceptance Reference:** AC-012, AC-013.

### FR-012: Broken Link & Missing Resource Reporting
- **Description:** Users shall be able to report a broken PDF link or missing subject paper; Admins shall be able to review and resolve reports.
- **Actor:** Guest Visitor / Student (submit), Administrator (resolve).
- **Preconditions:** Target resource or subject exists.
- **Main Behavior:** Creates a report record with reason and optional note; rate-limited to prevent spam.
- **Error Behavior:** Spam/excessive submissions return HTTP 429.
- **Priority:** P1 (Phase 1/2).
- **Dependencies:** FR-006.
- **Acceptance Reference:** AC-014.

---

## 7. Module: Error Handling

### FR-013: Standardized API Error Responses
- **Description:** All API errors shall return a consistent JSON envelope (`error.code`, `error.message`, `error.details`, `request_id`) without leaking stack traces or internal secrets.
- **Actor:** System.
- **Main Behavior:** Global exception handlers map validation, auth, not-found, rate-limit, and upstream storage errors to standard HTTP status codes.
- **Priority:** P0 (Phase 1).
- **Acceptance Reference:** AC-015.
