# Technology Evaluation — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Technology Evaluation |
| **Project Name** | Learning Space |
| **Document ID** | DOC-ARC-002 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [TRD.md](TRD.md), [RESEARCH_REPORT.md](../08_Research/RESEARCH_REPORT.md), [OPEN_QUESTIONS.md](../01_Project_Overview/OPEN_QUESTIONS.md) |

---

## 1. Frontend: React + Vite vs. Alternatives

| Criterion | React + Vite (Preferred) | Next.js (App Router) | Astro + React Islands |
| :--- | :--- | :--- | :--- |
| **Alignment with Preference** | Exact match | Replaces Vite with Next.js | Replaces Vite SPA model |
| **SEO Readiness** | Requires SSG/Prerendering (`vite-react-ssg` / `vike`) | Native SSR/SSG out of the box | Native SSG out of the box |
| **Complexity** | Low for SPA; Moderate with SSG plugin | Moderate–High (Server Components, caching) | Low for content; Moderate for dynamic admin |
| **Recommendation** | **Keep React + Vite + Tailwind CSS** and add build-time prerendering for public catalog routes. Do not silently switch to Next.js unless owner approves. | Alternative if full dynamic SSR is prioritized over Vite. | Alternative for static-first sites. |

---

## 2. Backend: Python + FastAPI vs. Alternatives

| Criterion | Python + FastAPI (Preferred) | Django + DRF | Node.js (Express / Fastify) |
| :--- | :--- | :--- | :--- |
| **Async I/O (Drive/R2/Mongo)** | Native `async/await`, Motor + `httpx` | Primarily sync (async improving) | Native async |
| **Validation & Docs** | Built-in Pydantic + OpenAPI/Swagger | DRF Serializers | Requires Zod/Joi + manual Swagger |
| **Ecosystem Fit** | Excellent for future AI/ML (Phase 6) | Heavyweight ORM (SQL-centric) | Good, but splits language from Python AI |
| **Recommendation** | **Keep Python + FastAPI.** Ideal for async APIs, clean validation, and future AI expansion. | Not ideal for MongoDB. | Viable, no reason to switch. |

---

## 3. Database: MongoDB Atlas vs. Alternatives

| Criterion | MongoDB Atlas M0 (Preferred) | PostgreSQL (Supabase / Neon) |
| :--- | :--- | :--- |
| **Schema Flexibility** | High (handles K-Scheme vs. I-Scheme metadata variance cleanly) | Rigid relational migrations |
| **Free Tier Limits** | 512 MB storage, 500 conns, 100 ops/sec, 30-day inactivity pause | Supabase: 500 MB, 7-day pause; Neon: 512 MB, scale-to-zero |
| **Cost** | \$0 (M0) → \$9+/mo (Flex/M2+) | \$0 → \$19–\$25/mo |
| **Recommendation** | **Keep MongoDB Atlas.** Enforce strict Pydantic schemas in FastAPI to prevent document drift. | Strong alternative if relational joins were primary. |

---

## 4. Backend Hosting Provider Evaluation (Decision Pending)

| Provider | Free Tier Model | Cold Start / Sleep Policy | Card Required? | FastAPI Fit | Recommendation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Google Cloud Run** | Always Free: 2M reqs/mo, 360k GB-sec | Scale-to-zero; ~1–3s cold start | Yes (Blaze + budget alert) | Excellent (Docker/Buildpacks) | **Recommended** for production reliability & zero-sleep surprises. |
| **Render** | 750 free instance hrs/mo | Sleeps after 15 min idle; ~50–60s cold start | No | Good (Native Python/Docker) | Good for early dev/testing; paid (\$7/mo) needed for production. |
| **Railway** | \$5 trial, then \$1–\$5/mo credit | Sleeps after 5–10 min idle; ~5–10s cold start | No (Free plan) | Excellent DX | Good for staging; free credit can deplete quickly. |
| **Fly.io** | \$5/mo personal org credit | Scale-to-zero; ~1–3s cold start | Yes | Good (Docker `flyctl`) | Viable alternative to Cloud Run. |

---

## 5. Storage: Google Drive + Cloudflare R2 (Confirmed)

- **Google Drive:** Free incremental storage on existing 5 TB account; API quota is generous (1M units/min project, 325k/min user), but **not a production CDN**. Suitable for Phase 1 MSBTE PDFs with link-health monitoring.
- **Cloudflare R2:** 10 GB free/month, 10M Class A & 10M Class B free/month, **\$0.00 egress**, S3-compatible presigned URLs. Ideal for self-created notes.
- **Frontend Hosting (Vercel):** Excellent CDN and Git integration. *Constraint:* Hobby plan is non-commercial; upgrade to Pro (\$20/mo) or move static assets to Cloudflare Pages before enabling AdSense/monetization.
