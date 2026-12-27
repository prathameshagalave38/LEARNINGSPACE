# Risk Assessment & Register — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Risk Assessment |
| **Project Name** | Learning Space |
| **Document ID** | DOC-RES-004 |
| **Version** | 1.0.0 |
| **Status** | Active |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [ASSUMPTIONS_AND_CONSTRAINTS.md](../01_Project_Overview/ASSUMPTIONS_AND_CONSTRAINTS.md), [SECURITY.md](../03_Technical_Architecture/SECURITY.md), [DISASTER_RECOVERY.md](../06_Deployment_And_Operations/DISASTER_RECOVERY.md) |

---

| Risk ID | Category | Description | Prob. | Impact | Severity | Mitigation | Contingency | Owner | Status |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| **RISK-001** | Legal / Copyright | Hosting/monetizing third-party copyrighted textbooks or triggering AdSense copyright flags. | Med | High | **High** | Host only official board papers (`public_board`) & original notes (`original`); enforce upload copyright review. | Immediate takedown workflow via `status = archived`. | Owner | Open |
| **RISK-002** | Content | Incorrectly tagging K-Scheme vs. I-Scheme papers or subject codes. | Med | High | **High** | Strict validation checklist (`CONTENT_VALIDATION.md`) + user report button. | Quick metadata patch via Admin/DB. | Content Mgr | Open |
| **RISK-003** | Storage | Broken Google Drive links or Drive API rate limiting (`429`/`403`) under traffic spikes. | Med | Med | **Med** | Exponential backoff with jitter; weekly automated Drive link-health check; report queue. | Migrate high-traffic PDFs to Cloudflare R2. | Developer | Open |
| **RISK-004** | Hosting | Free-tier backend sleep policies (e.g., Render 50–60s cold start) causing poor UX or timeouts. | High | Med | **Med** | Prefer Google Cloud Run (1–3s cold start) or paid tier (\$7/mo) for production. | Upgrade backend plan or switch provider. | Owner / Dev | Open |
| **RISK-005** | Database | MongoDB Atlas M0 512 MB limit or 30-day inactivity pause. | Low | High | **Med** | Store no PDFs in DB; bound indexes; ping `/health` every 5 min; daily `mongodump` to R2. | Upgrade to Atlas Flex/M2+ or restore dump. | Developer | Open |
| **RISK-006** | SEO | Vite SPA serving empty HTML shell causing slow indexing or Soft 404s. | High | High | **High** | Implement build-time SSG/prerendering + `sitemap.xml` + real HTTP 404s. | Switch public catalog to SSR framework if needed. | Developer | Open |
| **RISK-007** | Security | Exposure of R2 keys, Drive Service Account JSON, or broken RBAC on admin routes. | Low | Crit | **High** | Env-only secrets, server-side RBAC dependencies, `%PDF-` magic-byte checks, audit logs. | Rotate all keys immediately per `DISASTER_RECOVERY.md`. | Developer | Open |
| **RISK-008** | Cost / Hosting | Monetization on Vercel Hobby tier violates non-commercial terms. | Med | Med | **Med** | Keep Phase 1 non-commercial; budget Vercel Pro (\$20/mo) before Phase 6 ads/premium. | Move static frontend to Cloudflare Pages. | Owner | Open |
