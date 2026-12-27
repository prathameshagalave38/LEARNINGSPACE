# Project Scope — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Project Scope |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OVW-004 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [PROJECT_CHARTER.md](PROJECT_CHARTER.md), [PRD.md](PRD.md), [ROADMAP.md](ROADMAP.md), [ASSUMPTIONS_AND_CONSTRAINTS.md](ASSUMPTIONS_AND_CONSTRAINTS.md) |

---

## 1. Phase 0 Scope (Current Task)

**In Scope:**
- Project discovery, gap analysis, and external technical/academic research.
- Complete software documentation suite (`README.md` and `docs/01_*` through `docs/08_*`).
- Cross-document consistency validation and final documentation audit.

**Out of Scope for Phase 0:**
- Writing application code (frontend, backend, database migrations).
- Creating UI/UX visual designs, wireframes, color palettes, typography, or design tokens.
- Provisioning cloud services, credentials, or deploying live infrastructure.

---

## 2. Phase 1 Scope (MVP — Initial Educational Resource Platform)

**In Scope:**
- Public web interface for browsing educational resources by Branch → Scheme → Semester → Subject → Resource Category.
- Support for K-Scheme and I-Scheme distinctions, Academic Years (where applicable), and Winter/Summer exam sessions.
- Configuration-driven support for 7 initial diploma engineering branches.
- Basic keyword and subject-code search and filtering.
- Hybrid PDF delivery: Google Drive for MSBTE PDFs, Cloudflare R2 for self-created notes.
- FastAPI REST API + MongoDB Atlas database for taxonomy and resource metadata.
- Essential SEO setup: clean URLs, dynamic meta tags, `sitemap.xml`, `robots.txt`, canonical URLs, and prerendering/SSR strategy.
- Seed/import tooling for the initial ~1,418 PDF collection.

**Out of Scope for Phase 1 (MVP):**
- Full Admin Web CMS (deferred to Phase 2; Phase 1 uses controlled seeding/admin scripts).
- User registration, login, and student profiles (deferred to Phase 3).
- Bookmarks and recently viewed history (deferred to Phase 4).
- AI-generated notes, quizzes, online tests, and progress tracking (deferred to Phase 6).
- Google AdSense, payments, or premium paywalls (deferred to Phase 6).
- Amazon S3 and Supabase Storage integrations.

---

## 3. Future Phase Scope (Phases 2–6)

- **Phase 2:** Admin & Content Manager Web Portal, R2 upload workflows, Drive metadata linking, content validation queues, broken-link reporting.
- **Phase 3:** User authentication (registration, email verification, login, password reset) and RBAC enforcement.
- **Phase 4:** Student Dashboard, Bookmarks, Recently Viewed Resources, User Profiles.
- **Phase 5:** Advanced Search (autocomplete, typo tolerance, faceted filtering), performance caching, and SEO expansion.
- **Phase 6:** AI-powered study assistance, AI-generated notes/quizzes, online tests, progress tracking, additional educational programs beyond MSBTE, and monetization.

---

## 4. Technical & Business Boundaries

1. **UI/UX Exclusion:** Visual design is not finalized; all documentation describes functional behavior and system contracts without prescribing visual appearance.
2. **Storage Boundary:** Only Google Drive and Cloudflare R2 are permitted in initial implementation. Amazon S3 and Supabase Storage are strictly future-only options.
3. **Stack Preservation:** React + Vite + Tailwind CSS, Python + FastAPI, MongoDB Atlas, and Vercel (frontend) are preserved as the preferred stack unless an owner-approved ADR changes them.
4. **No Fake Completeness:** Incomplete historical exam papers must be tracked as content gaps rather than fabricated.

---

## 5. Scope-Change Procedure

1. **Proposal:** Any addition, removal, or modification to approved scope must be documented as a Change Request or Architecture Decision Record (ADR) in [DECISIONS_LOG.md](../07_Project_Management/DECISIONS_LOG.md).
2. **Impact Analysis:** Evaluate impact on database schema, API contracts, storage, security, timeline, and cost.
3. **Approval:** Project Owner must explicitly approve scope changes before implementation begins.
4. **Documentation Sync:** Update `PROJECT_SCOPE.md`, `PRD.md`, `FRD.md`, `ROADMAP.md`, and `REQUIREMENTS_TRACEABILITY.md` prior to coding.
