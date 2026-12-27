# Research Report — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Technical & Domain Research Report |
| **Project Name** | Learning Space |
| **Document ID** | DOC-RES-001 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [TECHNICAL_REFERENCES.md](TECHNICAL_REFERENCES.md), [TECHNOLOGY_EVALUATION.md](../03_Technical_Architecture/TECHNOLOGY_EVALUATION.md), [COMPETITOR_ANALYSIS.md](COMPETITOR_ANALYSIS.md), [RISK_ASSESSMENT.md](RISK_ASSESSMENT.md) |

---

## 1. Executive Summary

This report documents verified technical, academic, SEO, security, and operational findings gathered on **2026-12-26** to guide the architecture of **Learning Space**. Verified facts are explicitly separated from user-provided estimates and engineering recommendations.

---

## 2. MSBTE Academic Structure (Verified Findings)

- **Schemes:** MSBTE transitioned from the pre-NEP **I-Scheme** (typically 5-digit course codes such as `22xxx`, industrial training & micro-projects) to the NEP 2020-aligned **K-Scheme** (updated 6-digit course codes such as `31xxxx`, multiple entry/exit options, life skills, 5th-sem Internship [ITR], and 6th-sem Capstone Project [CPE]).
- **Examination Sessions:** Bi-annual semester pattern:
  - **Winter Session:** Primarily odd semesters (1, 3, 5) + backlogs; theory exams typically Nov–Dec.
  - **Summer Session:** Primarily even semesters (2, 4, 6) + backlogs; theory exams typically Apr–May.
- **Branches:** Common MSBTE branch codes include `CO`/`CM` (Computer), `IF` (Information Technology), `ME` (Mechanical), `CE` (Civil), `EE` (Electrical), `EJ`/`ET` (Electronics & Telecommunication), `AE` (Automobile), `AI` (AI & Data Science).
- **Recommendation:** Model branches, schemes, and subjects in configuration-driven MongoDB collections so K-Scheme and I-Scheme never mix.

---

## 3. Hybrid Storage Feasibility (Google Drive + Cloudflare R2)

- **Google Drive API v3 (Verified):**
  - Uses quota units: **1,000,000 units/min per project** and **325,000 units/min per user** (`files.get?alt=media` costs 5 units; `files.list` costs 100 units).
  - Service accounts have **no personal Drive storage quota**; root folders/Shared Drives must be shared with the service account email.
  - Rate-limit errors (`429`/`403`) require truncated exponential backoff with jitter.
  - **Limitation:** Google Drive is not a production CDN; direct/mediated links are recommended for MVP to avoid backend bandwidth bottlenecks, with weekly link-health checks.
- **Cloudflare R2 (Verified):**
  - **Free Tier:** 10 GB/month storage, 10M Class A ops/month, 10M Class B ops/month, **\$0.00 egress**.
  - S3-compatible endpoint (`https://<ACCOUNT_ID>.r2.cloudflarestorage.com`, region `auto`) supports AWS SigV4 presigned URLs (1 second to 7 days expiry) via Python `boto3`.
  - **Recommendation:** Keep R2 bucket private and issue 10-minute presigned URLs from FastAPI.

---

## 4. Database & Backend Hosting Feasibility

- **MongoDB Atlas M0 Free Tier (Verified):**
  - **512 MB** total storage (data + indexes), **500 concurrent connections**, **100 CRUD ops/sec**, **10 GB in / 10 GB out per 7 days**, and **auto-pause after 30 days of zero connections**.
  - **Recommendation:** Use a single `AsyncIOMotorClient` singleton in FastAPI with bounded `max_pool_size` (20–50), lean indexes, and scheduled health-check traffic.
- **Backend Hosting (Verified Comparison):**
  - **Google Cloud Run:** Always Free (2M reqs/mo), 1–3s cold start, requires billing card + budget alert. **Recommended** for production reliability.
  - **Render Free:** 750 hrs/mo, no card, but sleeps after 15 min idle with ~50–60s cold start.
  - **Railway:** \$1–\$5/mo credit, sleeps after 5–10 min idle.
  - **Fly.io:** \$5/mo credit, requires card, 1–3s cold start.

---

## 5. SEO Feasibility for React + Vite

- **Verified Challenge:** Standard Vite SPAs serve an empty `<div id="root"></div>`, causing delayed Googlebot JS rendering, empty social previews, and **Soft 404** errors when `/* -> /index.html` rewrites return HTTP 200 for missing URLs.
- **Recommendation:** Implement build-time prerendering/SSG (`vite-react-ssg` or `vike`) for public branch, scheme, semester, and subject pages, paired with `react-helmet-async`, JSON-LD structured data, automated `sitemap.xml`, `robots.txt`, and real HTTP 404 handling on Vercel.

---

## 6. Monetization, Copyright & Privacy Considerations

- **Google AdSense (Verified):** Rejects "Low Value Content" (pages with only a download button and minimal text) and unauthorized copyrighted material. Subject/resource pages should include original editorial value (syllabus summaries, exam patterns, study tips) and host only official board papers (`public_board`) or original notes (`original`).
- **Vercel Hobby Tier Constraint:** Non-commercial only; upgrade to Vercel Pro (\$20/mo) or migrate static hosting before enabling monetization.
- **Privacy (India DPDP Act 2023):** Collect minimal PII, obtain clear consent for analytics/ads, and redact sensitive data from logs.
