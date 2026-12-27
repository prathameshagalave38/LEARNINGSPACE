# Deployment Guide (Proposed) — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Deployment Architecture & Procedures |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OPS-001 |
| **Version** | 1.0.0 |
| **Status** | Proposed (No infrastructure deployed yet) |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [TECHNOLOGY_EVALUATION.md](../03_Technical_Architecture/TECHNOLOGY_EVALUATION.md), [ENVIRONMENT_VARIABLES.md](ENVIRONMENT_VARIABLES.md), [DISASTER_RECOVERY.md](DISASTER_RECOVERY.md) |

---

## 1. Environments

| Environment | Frontend | Backend | Database | Storage |
| :--- | :--- | :--- | :--- | :--- |
| **Development** | Local Vite (`localhost:5173`) | Local Uvicorn (`localhost:8000`) | Local MongoDB or Atlas Dev | Dev R2 bucket + Test Drive folder |
| **Staging** | Vercel Preview URL | Staging Backend Service | Atlas Staging DB | Staging R2 bucket |
| **Production** | Vercel Production (Custom Domain + HTTPS) | Cloud Run / Render / Railway (TBD) | MongoDB Atlas M0+ | Prod R2 bucket + Prod Drive folder |

---

## 2. Frontend Deployment (Vercel)

- Connect GitHub repository to Vercel; `main` deploys to production, pull requests generate preview deployments.
- Build command executes Vite build + SSG prerendering (if approved) and generates `sitemap.xml` / `robots.txt`.
- Configure `vercel.json` (or static routes) so missing paths return a real **404** rather than a Soft 404.
- **Commercial Note:** Upgrade from Vercel Hobby to Pro (or migrate static hosting) prior to enabling Phase 6 monetization.

---

## 3. Backend Deployment (Provider Pending Approval)

- Package FastAPI with a production `Dockerfile` running `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
- **Google Cloud Run (Recommended):** Set `--min-instances 0` (Always Free) or `1` (if eliminating 1–3s cold starts), configure GCP billing alerts, and inject secrets via Secret Manager / env vars.
- **Render / Railway / Fly.io:** Connect GitHub repo, set Python/Docker build, configure health check path `/api/v1/health`.

---

## 4. Verification & Rollback

- **Post-Deploy Verification:** Check `GET /api/v1/health` (`200 OK`, DB connected), verify CORS from frontend domain, test 1 R2 presigned URL and 1 Google Drive resource access.
- **Rollback Strategy:** Vercel supports instant 1-click deployment rollback; Cloud Run / Render / Railway support reverting to the previous container image/commit.
