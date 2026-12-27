# Technical Requirements Document (TRD) — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Technical Requirements Document |
| **Project Name** | Learning Space |
| **Document ID** | DOC-ARC-001 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [TECHNOLOGY_EVALUATION.md](TECHNOLOGY_EVALUATION.md), [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md), [SRS.md](../02_Requirements/SRS.md), [NFR.md](../02_Requirements/NFR.md) |

---

## 1. Purpose

This Technical Requirements Document (TRD) translates product and system requirements into concrete technology responsibilities, integration requirements, and engineering recommendations while respecting the preferred stack.

---

## 2. Stack Components & Technical Evaluation Summary

### 2.1 Frontend: React + Vite + Tailwind CSS
- **Why Needed:** Delivers a fast, responsive web application across mobile, tablet, and desktop.
- **Responsibility:** Routing, hierarchical resource browsing, search UI, PDF viewer/download triggers, SEO metadata, and (Phase 2+) Admin/Student interfaces.
- **Alternatives:** Next.js, Remix, Astro (evaluated in [TECHNOLOGY_EVALUATION.md](TECHNOLOGY_EVALUATION.md)).
- **Limitations:** Standard Vite SPAs render an empty HTML shell initially, which can delay Googlebot indexing and cause Soft 404s.
- **Recommendation:** Retain **React + Vite + Tailwind CSS** as preferred, paired with **build-time prerendering/SSG** (e.g., `vite-react-ssg` or `vike`) + `react-helmet-async` + automated `sitemap.xml` for public catalog routes (Pending Owner Approval).

### 2.2 Backend: Python + FastAPI
- **Why Needed:** High-performance async REST API with automatic OpenAPI/Swagger documentation and strict Pydantic validation.
- **Responsibility:** Taxonomy & resource APIs, search, hybrid storage mediation (Drive + R2), RBAC, authentication (Phase 3), rate limiting, and audit logging.
- **Alternatives:** Django REST Framework, Node.js (Express/NestJS).
- **Limitations:** Requires ASGI server (Uvicorn/Gunicorn) and careful async connection pooling with MongoDB.
- **Recommendation:** **Python 3.11+ with FastAPI** (Confirmed Preferred Direction).

### 2.3 Database: MongoDB Atlas
- **Why Needed:** Flexible document model well-suited for evolving academic schemas (K-Scheme vs. I-Scheme metadata differences) and fast hierarchical queries.
- **Responsibility:** Store `branches`, `schemes`, `subjects`, `resources`, `resource_reports`, `users` (Phase 3), `bookmarks` (Phase 4), and `audit_logs` (Phase 2).
- **Limitations (M0 Free Tier):** 512 MB total storage (data + indexes), 500 concurrent connections, 100 CRUD ops/sec, 30-day inactivity pause.
- **Recommendation:** **MongoDB Atlas M0** for MVP using Motor (`AsyncIOMotorClient`) singleton with bounded `max_pool_size` (e.g., 20–50).

### 2.4 File Storage: Google Drive + Cloudflare R2 (Confirmed Hybrid)
- **Google Drive Responsibility:** Store collected MSBTE PDFs (~1,418 files / ~225.70 MB). Accessed via Google Drive API v3 (Service Account) for metadata/link verification and mediated delivery.
- **Cloudflare R2 Responsibility:** Store self-created notes and platform-managed files. Accessed via S3-compatible API (`boto3`) generating short-lived AWS SigV4 presigned URLs. Zero egress fees; 10 GB free/month.
- **Excluded at Launch:** Amazon S3 and Supabase Storage.

### 2.5 Hosting
- **Frontend Hosting:** **Vercel** (Global CDN, Git push deploys). *Note:* Free Hobby tier is non-commercial; commercial monetization (Phase 6) requires Vercel Pro or migration.
- **Backend Hosting:** Pending Owner Approval between **Google Cloud Run** (recommended for production-grade scale-to-zero and 2M free reqs/mo), **Render**, **Railway**, and **Fly.io**.

### 2.6 Supporting Cross-Cutting Concerns
- **Authentication (Phase 3):** Short-lived JWT Access Token + HTTP-only Secure Refresh Cookie (or MongoDB-backed session). Evaluated in [AUTHENTICATION.md](AUTHENTICATION.md).
- **Email Verification (Phase 3):** Transactional email provider (e.g., Resend / Brevo / Postmark free tier — TBD).
- **Caching:** HTTP `Cache-Control` headers on public taxonomy endpoints; defer Redis until traffic exceeds MongoDB M0 100 ops/sec.
- **Background Tasks:** FastAPI `BackgroundTasks` for lightweight async tasks (e.g., audit log writes, report notifications); scheduled external cron/GitHub Actions for periodic broken-link checks.
- **Search:** MongoDB text + prefix indexes in Phase 1; evaluate Atlas Search in Phase 5.
- **Rate Limiting:** `slowapi` (or ASGI middleware) in-memory per-instance for MVP; Redis-backed only if horizontally scaled.
- **Logging & Monitoring:** Structured JSON logs to stdout + Sentry (free tier) for error tracking + external uptime monitor (e.g., UptimeRobot/Better Stack).
