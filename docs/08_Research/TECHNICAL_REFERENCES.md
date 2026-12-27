# Technical References — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Technical References |
| **Project Name** | Learning Space |
| **Document ID** | DOC-RES-002 |
| **Version** | 1.0.0 |
| **Status** | Active |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [RESEARCH_REPORT.md](RESEARCH_REPORT.md), [TECHNOLOGY_EVALUATION.md](../03_Technical_Architecture/TECHNOLOGY_EVALUATION.md) |

---

## 1. MSBTE (Curriculum & Examinations)
- **MSBTE Official Portal** — Maharashtra State Board of Technical Education (`https://msbte.ac.in` / `https://msbte.edu.in`) — Access Date: 2026-12-26. *Verified:* K-Scheme (NEP 2020) vs. I-Scheme curriculum transition, 6-digit (`31xxxx`) vs. 5-digit (`22xxx`) course codes, Winter (Nov/Dec) and Summer (Apr/May) exam sessions.

## 2. Frontend & SEO
- **React & Vite Documentation** — Meta / Vite (`https://vite.dev`) — Access Date: 2026-12-26. *Verified:* SPA build behavior and SSG/prerendering options.
- **Google Search Central — JavaScript SEO & Sitemaps** — Google (`https://developers.google.com/search`) — Access Date: 2026-12-26. *Verified:* Async JS rendering queue, Soft 404 risks on SPA catch-all rewrites, `sitemap.xml`, `robots.txt`, and URL Inspection verification.

## 3. Backend & Database
- **FastAPI Documentation** — Sebastián Ramírez (`https://fastapi.tiangolo.com`) — Access Date: 2026-12-26. *Verified:* Async ASGI lifecycle, Pydantic validation, OpenAPI generation.
- **MongoDB Atlas M0 Free Tier Limits & Motor** — MongoDB, Inc. (`https://www.mongodb.com/docs/atlas/reference/free-shared-limitations/`) — Access Date: 2026-12-26. *Verified:* 512 MB storage limit, 500 concurrent connections, 100 ops/sec, 30-day inactivity pause, `AsyncIOMotorClient` pooling.

## 4. Storage (Google Drive & Cloudflare R2)
- **Google Drive API v3 Quotas & Media Downloads** — Google (`https://developers.google.com/drive/api/guides/limits`) — Access Date: 2026-12-26. *Verified:* 1,000,000 quota units/min project limit, 325,000/min user limit, `alt=media` (5 units), service account storage sharing requirement, exponential backoff.
- **Cloudflare R2 Pricing, S3 Compatibility & Presigned URLs** — Cloudflare (`https://developers.cloudflare.com/r2/`) — Access Date: 2026-12-26. *Verified:* 10 GB free storage, 10M Class A/B ops free, \$0.00 egress, S3 endpoint format, `auto` region, SigV4 presigned URLs (1s–7d).

## 5. Hosting
- **Google Cloud Run Pricing & Free Tier** — Google Cloud (`https://cloud.google.com/run/pricing`) — Access Date: 2026-12-26. *Verified:* Always Free 2M requests/month, scale-to-zero, billing account requirement.
- **Render, Railway, Fly.io Pricing & Free Tiers** — Render (`https://render.com/pricing`), Railway (`https://railway.com/pricing`), Fly.io (`https://fly.io/docs/about/pricing/`) — Access Date: 2026-12-26. *Verified:* Sleep policies, cold-start durations, and monthly credit limits.

## 6. Security & Monetization Policies
- **OWASP Top 10 & API Security Top 10** — OWASP Foundation (`https://owasp.org`) — Access Date: 2026-12-26. *Verified:* Input validation, broken object/function-level authorization, rate limiting, and secrets management.
- **Google AdSense Program Policies** — Google (`https://support.google.com/adsense/answer/48182`) — Access Date: 2026-12-26. *Verified:* Low-value content rules for download sites and copyright compliance requirements.
