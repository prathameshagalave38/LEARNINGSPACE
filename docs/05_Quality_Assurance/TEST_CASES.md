# Test Cases — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Test Cases |
| **Project Name** | Learning Space |
| **Document ID** | DOC-QA-003 |
| **Version** | 1.0.0 |
| **Status** | Draft (Not Yet Executed — No Code Exists) |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [ACCEPTANCE_CRITERIA.md](../02_Requirements/ACCEPTANCE_CRITERIA.md), [REQUIREMENTS_TRACEABILITY.md](../02_Requirements/REQUIREMENTS_TRACEABILITY.md) |

> **Rule:** All test cases below have Status = **Not Executed**. Never mark a test as Passed without actual execution against implemented code.

---

| Test ID | Title | Preconditions | Steps | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-001** | List active branches | Active & inactive branches seeded | `GET /api/v1/branches` | HTTP 200; only `is_active=true` branches returned in `display_order`. | — | Not Executed |
| **TC-002** | Invalid branch slug 404 | None | `GET /api/v1/branches/invalid/schemes` | HTTP 404 with standard error envelope. | — | Not Executed |
| **TC-003** | Duplicate branch code 409 (Phase 2) | Admin auth; `CO` exists | `POST /api/v1/admin/branches` with `code="CO"` | HTTP 409 Conflict. | — | Not Executed |
| **TC-004** | K-Scheme vs I-Scheme isolation | Subjects in both schemes for `CO` | Query `GET /api/v1/subjects?branch=co&scheme=k-scheme` | Only K-Scheme subjects returned; zero I-Scheme items. | — | Not Executed |
| **TC-005** | Semester subject listing | Subjects seeded for Sem 3 | Query `semester=3` | Only Sem 3 subjects returned. | — | Not Executed |
| **TC-006** | Resource filter by category & session | PYQs for Winter 2024 & Summer 2025 | Filter `category=pyq&exam_session=winter&exam_year=2024` | Only Winter 2024 PYQs returned. | — | Not Executed |
| **TC-007** | R2 presigned URL generation | Published R2 resource exists | `GET /api/v1/resources/{id}/access` | HTTP 200 with signed URL (`expires_in_seconds` present); no R2 secrets leaked. | — | Not Executed |
| **TC-008** | Google Drive PDF access | Published Drive resource exists | `GET /api/v1/resources/{id}/access` | HTTP 200 with valid Drive access URL (or stream). | — | Not Executed |
| **TC-009** | Subject code & keyword search | Subject `313302` seeded | `GET /api/v1/search?q=313302` | HTTP 200; `313302` subject & resources returned. | — | Not Executed |
| **TC-010** | SEO sitemap & 404 check | Staging build deployed | Fetch `/sitemap.xml`, `/robots.txt`, and `/non-existent-route` | Valid XML sitemap, robots.txt, and real HTTP 404 (not Soft 404). | — | Not Executed |
| **TC-011** | Auth registration, login & rate limit (Phase 3) | Auth enabled | Register duplicate email; exceed 5 failed logins | Duplicate returns 409; brute force returns 429. | — | Not Executed |
| **TC-012** | Unauthorized admin access (Phase 2) | Guest or `student` token | `POST /api/v1/admin/resources/r2-upload` | HTTP 401 (guest) or HTTP 403 (student). | — | Not Executed |
| **TC-013** | Non-PDF upload rejection (Phase 2) | Admin token | Upload `.txt` renamed to `.pdf` | HTTP 422; file rejected before R2 upload. | — | Not Executed |
| **TC-014** | Broken link report & rate limit | Valid resource | Submit report; spam >5 reports/min | First returns 201; excess returns 429. | — | Not Executed |
| **TC-015** | Upstream storage failure | Drive file ID deleted/404 | `GET /api/v1/resources/{id}/access` | Graceful 502/503 JSON error; no unhandled 500 crash. | — | Not Executed |
| **TC-016** | Standardized error envelope | Any invalid request | Send malformed ID | JSON contains `error.code`, `error.message`, `request_id`; no stack trace. | — | Not Executed |
