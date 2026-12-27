# Decisions Log (ADRs) — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Architecture Decisions Log |
| **Project Name** | Learning Space |
| **Document ID** | DOC-PM-004 |
| **Version** | 1.0.0 |
| **Status** | Active |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [ASSUMPTIONS_AND_CONSTRAINTS.md](../01_Project_Overview/ASSUMPTIONS_AND_CONSTRAINTS.md), [OPEN_QUESTIONS.md](../01_Project_Overview/OPEN_QUESTIONS.md) |

---

### ADR-001: Staged Hybrid Storage Strategy (Google Drive + Cloudflare R2)
- **Date:** 2026-12-26
- **Status:** **Confirmed**
- **Context:** Platform needs to serve ~1,418 collected MSBTE PDFs (~225.70 MB) and future self-created study notes at minimal cost.
- **Options Considered:** (1) All files in Google Drive, (2) All files in Cloudflare R2 / S3, (3) Hybrid Google Drive + Cloudflare R2, (4) Adding S3 + Supabase Storage.
- **Decision:** Use **Google Drive** for collected MSBTE PDFs and **Cloudflare R2** for self-created notes. Exclude Amazon S3 and Supabase Storage at launch.
- **Reasons:** Leverages existing 5 TB Google Drive storage for bulk MSBTE PDFs while using R2's 10 GB free tier and \$0.00 egress for platform-owned notes with clean S3 presigned URLs.
- **Consequences:** Requires backend storage abstraction (`storage_provider: "gdrive" | "r2"`) and Drive link-health monitoring.
- **Related Documents:** [FILE_STORAGE_STRATEGY.md](../04_Content_Management/FILE_STORAGE_STRATEGY.md)

---

### ADR-002: Preferred Application Technology Stack
- **Date:** 2026-12-26
- **Status:** **Preferred / Proposed**
- **Context:** Need a modern, AI-friendly, scalable stack for MVP and future expansion.
- **Decision:** React + Vite + Tailwind CSS (Frontend on Vercel), Python + FastAPI (Backend), MongoDB Atlas (Database).
- **Consequences:** Fast async API development and flexible document schema; requires build-time prerendering/SSG for Vite SPA SEO and careful Atlas M0 (512 MB) index sizing.
- **Related Documents:** [TRD.md](../03_Technical_Architecture/TRD.md), [TECHNOLOGY_EVALUATION.md](../03_Technical_Architecture/TECHNOLOGY_EVALUATION.md)

---

### ADR-003: Configuration-Driven Academic Taxonomy
- **Date:** 2026-12-26
- **Status:** **Proposed**
- **Context:** Platform must support 7 initial branches, K-Scheme vs. I-Scheme differences, and future expansion without code rewrites.
- **Decision:** Store branches, schemes, and subjects in MongoDB collections (`branches`, `schemes`, `subjects`) with `is_active` flags rather than hardcoding lists.
- **Related Documents:** [SUBJECT_TAXONOMY.md](../04_Content_Management/SUBJECT_TAXONOMY.md)

---

### ADR-004: Backend Hosting Provider
- **Date:** 2026-12-26
- **Status:** **Pending Owner Approval**
- **Context:** Vercel hosts the frontend; FastAPI backend requires an ASGI/Docker host.
- **Options Considered:** Google Cloud Run, Render, Railway, Fly.io.
- **Recommendation:** Google Cloud Run (Always Free 2M reqs/mo, 1–3s cold start) or Render Paid (\$7/mo) for production reliability.
- **Related Documents:** [TECHNOLOGY_EVALUATION.md](../03_Technical_Architecture/TECHNOLOGY_EVALUATION.md), [OPEN_QUESTIONS.md](../01_Project_Overview/OPEN_QUESTIONS.md)

---

### ADR-005: Authentication Token Architecture (Phase 3)
- **Date:** 2026-12-26
- **Status:** **Pending Owner Approval**
- **Context:** Phase 3 introduces student accounts; Phase 2 introduces admin auth.
- **Recommendation:** Short-lived JWT Access Token (15 min) + DB-backed Refresh Token in `HttpOnly; Secure; SameSite=Lax` cookie, with Argon2id password hashing.
- **Related Documents:** [AUTHENTICATION.md](../03_Technical_Architecture/AUTHENTICATION.md)
