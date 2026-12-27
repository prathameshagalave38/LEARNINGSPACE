# Software Requirements Specification (SRS) — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Software Requirements Specification |
| **Project Name** | Learning Space |
| **Document ID** | DOC-REQ-002 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [FRD.md](FRD.md), [NFR.md](NFR.md), [TRD.md](../03_Technical_Architecture/TRD.md), [SYSTEM_ARCHITECTURE.md](../03_Technical_Architecture/SYSTEM_ARCHITECTURE.md) |

*(Structured with reference to ISO/IEC/IEEE 29148.)*

---

## 1. Introduction

### 1.1 Purpose
This Software Requirements Specification (SRS) defines the complete functional, external interface, data, security, and quality requirements for **Learning Space** from a system engineering perspective.

### 1.2 Scope
Learning Space is a web-based educational resource platform for MSBTE diploma engineering students, built with React + Vite + Tailwind CSS (frontend), Python + FastAPI (backend), MongoDB Atlas (database), and a hybrid Google Drive + Cloudflare R2 storage layer.

### 1.3 Definitions & Acronyms
- **MSBTE:** Maharashtra State Board of Technical Education.
- **K-Scheme / I-Scheme:** Curriculum frameworks administered by MSBTE.
- **PYQ:** Previous Year Question Paper.
- **RBAC:** Role-Based Access Control.
- **SPA / SSG / SSR:** Single Page Application / Static Site Generation / Server-Side Rendering.

---

## 2. System Overview & User Classes

### 2.1 System Context
The system comprises a public/authenticated web client communicating over HTTPS REST APIs with a FastAPI backend, which queries MongoDB Atlas and mediates access to Google Drive and Cloudflare R2.

### 2.2 User Classes
1. **Guest Visitor (Phase 1):** Unauthenticated user browsing public academic resources and searching the catalog.
2. **Student (Phase 3–4):** Authenticated user with access to bookmarks, recently viewed history, and profile preferences.
3. **Content Manager (Phase 2):** Authenticated staff role permitted to upload, edit, and validate educational resources.
4. **Administrator (Phase 2):** Full system privileges including branch/scheme configuration, user role management, and audit review.

### 2.3 Operating Environment
- **Client:** Modern mobile, tablet, and desktop web browsers (Chrome, Safari, Firefox, Edge).
- **Frontend Host:** Vercel CDN.
- **Backend Host:** Containerized/ASGI Python 3.11+ environment (provider TBD).
- **Database:** MongoDB Atlas (M0 initially).

---

## 3. System Requirements (SR-001 to SR-012)

| ID | Category | Requirement Statement | Trace |
| :--- | :--- | :--- | :--- |
| **SR-001** | Taxonomy | The system shall model the academic hierarchy (`Program → Branch → Scheme → Semester → Subject → Category → Resource`) in MongoDB collections using configuration-driven records. | FR-001 to FR-005 |
| **SR-002** | Scheme Isolation | The system shall enforce scheme-level scoping on all subject and resource queries so K-Scheme and I-Scheme materials remain strictly separated. | FR-003, FR-006 |
| **SR-003** | Search | The system shall provide a paginated search endpoint supporting subject code exact/prefix matching and keyword matching across subject names and resource titles. | FR-008 |
| **SR-004** | Hybrid Storage | The system shall route PDF retrieval requests based on `storage_provider` (`gdrive` or `r2`) without storing raw PDF binaries in MongoDB. | FR-007 |
| **SR-005** | R2 Presigned URLs | For `r2` resources, the backend shall generate time-limited AWS SigV4 presigned URLs using server-side R2 credentials. | FR-007 |
| **SR-006** | Google Drive Access | For `gdrive` resources, the backend shall store Drive `file_id` and deliver mediated view/download links (or proxied streams) while monitoring link validity. | FR-007 |
| **SR-007** | SEO Delivery | The frontend build/delivery pipeline shall serve crawlable HTML metadata, `sitemap.xml`, `robots.txt`, and canonical URLs for all public taxonomy and subject routes. | PR-006 |
| **SR-008** | Auth & Hashing | In Phase 3+, the backend shall hash all passwords using Argon2id (or bcrypt) and issue signed, expiring tokens/sessions with rate-limited auth endpoints. | FR-009, FR-010 |
| **SR-009** | RBAC | All administrative and content-modification endpoints shall enforce role checks server-side before executing any database or storage mutation. | FR-011 |
| **SR-010** | Input Validation | All API request bodies, query parameters, and uploaded files shall be validated via Pydantic schemas and server-side file-type/size checks. | FR-011, FR-013 |
| **SR-011** | Error Envelope | All 4xx/5xx API responses shall follow a uniform JSON error schema containing `code`, `message`, and `request_id`. | FR-013 |
| **SR-012** | Audit Logging | All admin mutations (create, update, delete, verify) shall generate immutable audit log entries with actor ID, timestamp, and target resource ID. | FR-011 |

---

## 4. External Interface Requirements

- **User Interfaces:** Functional requirements only; visual design is deferred until UI/UX finalization.
- **Software Interfaces:**
  - MongoDB Atlas via Motor (`AsyncIOMotorClient`).
  - Google Drive API v3 (REST/HTTPS) via Service Account.
  - Cloudflare R2 via S3-compatible API (`boto3` / SigV4).
  - Transactional Email API (Phase 3) for verification and password resets.
- **Communications Interfaces:** HTTPS (TLS 1.2+) for all client-server and server-to-cloud traffic; JSON over REST (`/api/v1/...`).

---

## 5. Data, Security & Performance Requirements

- **Data Requirements:** Defined in [DATABASE_DESIGN.md](../03_Technical_Architecture/DATABASE_DESIGN.md) and [CONTENT_METADATA_SCHEMA.md](../04_Content_Management/CONTENT_METADATA_SCHEMA.md).
- **Security Requirements:** Defined in [SECURITY.md](../03_Technical_Architecture/SECURITY.md) (OWASP Top 10 protections, NoSQL injection prevention, CORS, rate limiting, secrets management).
- **Performance, Availability & Scalability:** Defined with measurable targets in [NFR.md](NFR.md).

---

## 6. Verification Criteria

Every requirement (`SR-001` through `SR-012`) must be verified through automated unit/integration tests or documented QA test cases in [TEST_CASES.md](../05_Quality_Assurance/TEST_CASES.md) prior to phase release.
