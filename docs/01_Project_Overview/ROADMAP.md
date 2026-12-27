# Project Roadmap — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Project Roadmap |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OVW-005 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [PROJECT_CHARTER.md](PROJECT_CHARTER.md), [PRD.md](PRD.md), [PROJECT_SCOPE.md](PROJECT_SCOPE.md), [TASK_BREAKDOWN.md](../07_Project_Management/TASK_BREAKDOWN.md) |

---

## 1. Roadmap Overview

This roadmap defines a dependency-driven, phased delivery plan for Learning Space. **Fixed calendar deadlines are intentionally omitted** because team size, UI/UX design timelines, and owner approvals are not yet finalized.

```mermaid
flowchart LR
    P0["Phase 0: Research & Docs"] --> P1["Phase 1: Core Public Platform (MVP)"]
    P1 --> P2["Phase 2: Admin CMS & Validation"]
    P2 --> P3["Phase 3: Auth & User Accounts"]
    P3 --> P4["Phase 4: Student Personalization"]
    P4 --> P5["Phase 5: Search & SEO Optimization"]
    P5 --> P6["Phase 6: AI & Advanced Features"]
```

---

## 2. Phase Details

### Phase 0: Research and Documentation (Current)
- **Objectives:** Establish complete architectural, functional, content, QA, security, and operational blueprints before writing code.
- **Deliverables:** Complete `docs/` suite, `README.md`, `OPEN_QUESTIONS.md`, cross-document audit.
- **Dependencies:** User-provided project context and external technical research.
- **Completion Criteria:** All documentation files created, cross-checked for consistency, and open questions surfaced to Project Owner.
- **Risks:** Proceeding to coding before resolving open architectural decisions.

### Phase 1: Initial Educational Resource Platform (MVP)
- **Objectives:** Launch a fast, mobile-friendly, public resource discovery platform for MSBTE diploma students.
- **Features:**
  - Hierarchical browsing (Branch → Scheme → Semester → Subject → Category).
  - K-Scheme / I-Scheme and Winter / Summer session filtering.
  - Basic keyword and subject-code search.
  - Hybrid PDF delivery (Google Drive + Cloudflare R2).
  - SEO metadata, `sitemap.xml`, `robots.txt`, and prerendering/SSR setup.
- **Technical Requirements:** FastAPI backend, MongoDB Atlas M0 setup, Google Drive service account integration, Cloudflare R2 S3/presigned URL integration, Vercel frontend deployment, backend hosting deployment, initial catalog seed script.
- **Dependencies:** Phase 0 sign-off, UI/UX design completion, resolution of [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md).
- **Completion Criteria:** Initial ~1,418 PDFs indexed; all P0 functional and security test cases pass; public URLs accessible and indexable.
- **Risks:** Google Drive rate limits; backend free-tier cold starts; SPA SEO indexing delays.

### Phase 2: Content Management and Administrative Capabilities
- **Objectives:** Enable non-developer administrators and content managers to manage the catalog and upload materials safely.
- **Features:**
  - Admin authentication (initial admin bootstrap).
  - CRUD for Branches, Schemes, Semesters, Subjects, and Resource Categories.
  - Direct upload of self-created notes to Cloudflare R2 and linking of Google Drive file IDs.
  - Content validation queue, duplicate detection, and broken-link/missing-resource reports.
- **Technical Requirements:** Admin API endpoints, RBAC enforcement, audit logging, file validation (MIME/PDF header/size checks).
- **Dependencies:** Phase 1 core platform and MongoDB schema.
- **Completion Criteria:** Admin can add/edit/archive resources and resolve reported broken links without developer intervention.
- **Risks:** Unauthorized admin access if RBAC/auth is weak; accidental deletion of live resources.

### Phase 3: Authentication and User Accounts
- **Objectives:** Introduce secure student accounts as a foundation for personalization while keeping core public browsing friction-free.
- **Features:**
  - Student registration, email verification, login, logout, forgot/reset password.
  - Account status management (active, unverified, suspended).
- **Technical Requirements:** Secure password hashing (Argon2/bcrypt), JWT/session token management, email verification service integration, auth rate limiting.
- **Dependencies:** Phase 1–2 API and MongoDB `users` collection.
- **Completion Criteria:** All authentication security and OWASP test cases pass; email delivery failure handling verified.
- **Risks:** Email deliverability issues; credential stuffing/brute-force attacks.

### Phase 4: User-Specific Functionality
- **Objectives:** Increase student retention with personalized study tools.
- **Features:**
  - Student Dashboard, Bookmarks, Recently Viewed Resources, User Profiles (preferred branch/scheme/semester).
- **Technical Requirements:** `bookmarks` and `recent_views` data models, authenticated API endpoints.
- **Dependencies:** Phase 3 User Authentication.
- **Completion Criteria:** Authenticated students can save bookmarks and resume recent materials across devices.
- **Risks:** MongoDB Atlas M0 storage growth if user activity logs are unbounded.

### Phase 5: Search and Optimization Improvements
- **Objectives:** Scale discovery quality, performance, and organic search reach.
- **Features:**
  - Autocomplete, typo-tolerant search, faceted filtering, response caching, advanced structured data (JSON-LD), automated broken-link scanner.
- **Technical Requirements:** MongoDB Atlas Search or optimized text indexes, caching layer evaluation, background scheduled link checker.
- **Dependencies:** Phases 1–4.
- **Completion Criteria:** Sub-200ms search API response targets; automated weekly link health reports.
- **Risks:** Search index memory/storage overhead on M0 tier.

### Phase 6: Advanced Educational Features & Monetization Readiness
- **Objectives:** Expand educational value and introduce sustainable monetization.
- **Features:**
  - AI-powered educational assistance, AI-generated notes/quizzes, online tests, progress tracking, expansion to non-MSBTE programs, Google AdSense / premium resources.
- **Technical Requirements:** AI provider integration, assessment engine, payment gateway (if premium), commercial hosting tier upgrades (e.g., Vercel Pro).
- **Dependencies:** Phases 1–5, legal/privacy/copyright review.
- **Completion Criteria:** Defined per sub-initiative via dedicated ADRs and PRDs.
- **Risks:** AI hallucination in academic content; AdSense policy violations; increased infrastructure costs.
