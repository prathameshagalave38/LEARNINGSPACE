# Known Issues & Technical Gaps — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Known Issues |
| **Project Name** | Learning Space |
| **Document ID** | DOC-PM-006 |
| **Version** | 1.0.0 |
| **Status** | Active |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [OPEN_QUESTIONS.md](../01_Project_Overview/OPEN_QUESTIONS.md), [RISK_ASSESSMENT.md](../08_Research/RISK_ASSESSMENT.md) |

*(No application bugs exist yet because development has not started. Items below represent known planning and architectural gaps requiring resolution before or during Phase 1.)*

---

| ID | Category | Description | Impact | Resolution Path |
| :--- | :--- | :--- | :--- | :--- |
| **KI-001** | Content | Exact 7 initial diploma branches and their MSBTE branch codes are not yet confirmed. | Blocks final seed script configuration. | Owner to confirm in `OPEN_QUESTIONS.md` #1. |
| **KI-002** | Content | Apparent inversion in initial brief regarding K-Scheme (5–7 yrs) vs. I-Scheme (~2 yrs) paper history. | Risk of mislabeling scheme timelines. | Owner to clarify in `OPEN_QUESTIONS.md` #2. |
| **KI-003** | Hosting | Backend hosting provider is unconfirmed; free tiers on Render/Railway sleep after 5–15 min idle. | Cold-start latency (up to 60s on Render free) degrades UX. | Owner to select Cloud Run or paid tier in `OPEN_QUESTIONS.md` #5. |
| **KI-004** | SEO | Standard React + Vite SPA serves an empty HTML shell unless SSG/prerendering is added. | Slower Google indexing and potential Soft 404s. | Adopt `vite-react-ssg` / `vike` prerendering (`OPEN_QUESTIONS.md` #6). |
| **KI-005** | Hosting / Business | Vercel Hobby tier prohibits commercial use (including AdSense). | Blocks Phase 6 monetization on free tier. | Budget for Vercel Pro (\$20/mo) or alternative static host before monetization. |
