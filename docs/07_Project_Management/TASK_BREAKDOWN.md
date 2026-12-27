# Task Breakdown — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Task Breakdown |
| **Project Name** | Learning Space |
| **Document ID** | DOC-PM-001 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [ROADMAP.md](../01_Project_Overview/ROADMAP.md), [FRD.md](../02_Requirements/FRD.md), [TEST_PLAN.md](../05_Quality_Assurance/TEST_PLAN.md) |

---

## Epic 1: Foundation & Infrastructure (Phase 1)
- **T-101:** Initialize Git repo structure (`frontend/`, `backend/`), linters, and CI workflows. *Dep:* Owner approvals.
- **T-102:** Provision MongoDB Atlas M0, Cloudflare R2 private bucket, and Google Cloud Service Account.
- **T-103:** Implement FastAPI core app, config/env validation, Motor singleton DB client, and global error handlers (`FR-013`).

## Epic 2: Public Catalog, Search & Hybrid Storage (Phase 1)
- **T-201:** Create MongoDB indexes & Pydantic models for `branches`, `schemes`, `subjects`, `resources`, `resource_reports`.
- **T-202:** Build public taxonomy & resource listing endpoints (`API-001` to `API-005`).
- **T-203:** Implement Hybrid Storage service (`R2` SigV4 presigned URLs + `Google Drive` access mediation) (`API-006`).
- **T-204:** Implement search endpoint (`API-007`) and broken-link report endpoint (`API-008`) with rate limiting.
- **T-205:** Write initial seed/import script for ~1,418 Drive PDFs + initial R2 notes.

## Epic 3: Frontend MVP & SEO (Phase 1)
- **T-301:** Implement React + Vite + Tailwind app shell (following finalized UI/UX design).
- **T-302:** Build hierarchical browser, subject resource view, search UI, and report modal.
- **T-303:** Configure SEO (`react-helmet-async`, JSON-LD, `sitemap.xml`, `robots.txt`, SSG/prerendering).
- **T-304:** Deploy frontend to Vercel and backend to chosen host; execute Phase 1 QA (`TC-001` to `TC-016`).

## Epic 4: Admin CMS & Validation (Phase 2)
- **T-401:** Implement Admin/Content Manager RBAC and audit logging (`SR-009`, `SR-012`).
- **T-402:** Build Admin APIs (`API-009` to `API-014`) with `%PDF-` magic-byte validation.
- **T-403:** Build Admin CMS frontend views and link-health checker job.

## Epic 5: User Authentication & Personalization (Phases 3–4)
- **T-501:** Implement registration, email verification, login, refresh, logout, password reset (`API-015` to `API-020`).
- **T-502:** Implement student bookmarks, recently viewed, and profile preferences (Phase 4).
