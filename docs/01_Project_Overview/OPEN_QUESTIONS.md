# Open Questions & Pending Decisions — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Open Questions |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OVW-007 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [ASSUMPTIONS_AND_CONSTRAINTS.md](ASSUMPTIONS_AND_CONSTRAINTS.md), [DECISIONS_LOG.md](../07_Project_Management/DECISIONS_LOG.md) |

---

## Purpose

This document tracks all major project, architectural, content, and business decisions that cannot be safely finalized without explicit **Project Owner** input.

---

## 1. Exact List of 7 Initial Engineering Branches

- **Missing Information:** The exact names and MSBTE branch codes (e.g., `CO`/`CM`, `IF`, `ME`, `CE`, `EE`, `EJ`/`ET`, `AE`, `AI`) for the 7 initial branches.
- **Why It Matters:** Required to seed the configuration-driven `branches` collection and map the ~1,418 existing PDFs accurately.
- **Options:** Provide the exact 7 branch names/codes from the existing Drive folder structure.
- **Recommendation:** Extract the exact 7 branch names directly from the existing Google Drive repository and map them to official MSBTE branch codes.
- **Status:** **Pending Owner Approval**

---

## 2. K-Scheme vs. I-Scheme Historical Paper Timeline

- **Missing Information:** Clarification on whether K-Scheme or I-Scheme has the 5–7 year paper archive.
- **Why It Matters:** Research confirms MSBTE's **I-Scheme** is the older curriculum and **K-Scheme** is the newer NEP 2020-aligned curriculum. The initial brief stated "recent I-Scheme (~2 years)" and "older K-Scheme (5–7 years)," which appears inverted.
- **Recommendation:** Confirm that I-Scheme covers the older 5–7 year archive and K-Scheme covers the recent ~2 years (or clarify the actual contents of the Drive folder).
- **Status:** **Pending Owner Approval**

---

## 3. Public vs. Authenticated Resource Access

- **Missing Information:** Should students be able to view/download all public MSBTE PDFs and free notes without logging in during Phase 1 (and after Phase 3)?
- **Why It Matters:** Directly impacts MVP scope, SEO (Googlebot cannot index gated content behind a login wall), and whether Authentication (Phase 3) must move into Phase 1.
- **Options:**
  1. **Public Discovery & Access (Recommended):** All public MSBTE papers/syllabi and free notes are accessible without login; accounts (Phase 3) are only for bookmarks, history, and future premium features.
  2. **Login-Gated Downloads:** Users can browse titles publicly but must log in to view/download PDFs.
- **Recommendation:** Option 1 (Public Access) for maximum student adoption and SEO discoverability.
- **Status:** **Pending Owner Approval**

---

## 4. Google Drive File Delivery Mode

- **Missing Information:** How should Google Drive PDFs be delivered to the user?
- **Why It Matters:** Affects Google Drive API quotas, backend bandwidth costs, CORS, and link reliability.
- **Options:**
  1. **Direct Google Drive Preview/Download Redirect (via backend-managed URL):** Zero backend bandwidth cost; relies on Drive's viewer/CDN; requires files to be link-shared (`anyoneWithLink`) or Drive preview links.
  2. **Backend Proxy Streaming (`files.get?alt=media`):** Keeps files private in Drive; full access control; consumes backend server bandwidth and Google Drive API quota units.
  3. **Hybrid:** Public MSBTE PDFs served via controlled redirect/embed URLs; private/sensitive files proxied or moved to R2.
- **Recommendation:** Option 1 (or Option 3) for Phase 1 to avoid exhausting free/low-cost backend bandwidth, with backend link-health monitoring.
- **Status:** **Pending Owner Approval**

---

## 5. Backend Hosting Provider Selection

- **Missing Information:** Which hosting provider will run the Python/FastAPI backend?
- **Why It Matters:** Impacts cold-start latency, monthly budget, deployment workflow, and uptime.
- **Options:** Google Cloud Run (Always Free quota, 1–3s cold start, requires card), Render (no card, ~50–60s cold start on free tier), Railway (\$1–\$5 free credit, sleeps after 5–10m), Fly.io (\$5 credit, requires card).
- **Recommendation:** **Google Cloud Run** (for production-grade scale-to-zero and generous Always Free tier) or **Render Paid (\$7/mo)** / **Railway** if avoiding GCP billing setup. See [TECHNOLOGY_EVALUATION.md](../03_Technical_Architecture/TECHNOLOGY_EVALUATION.md).
- **Status:** **Pending Owner Approval**

---

## 6. React + Vite SEO Rendering Strategy

- **Missing Information:** Whether to use build-time prerendering/SSG (e.g., `vite-react-ssg` or `vike`) or SSR for public branch/subject pages.
- **Why It Matters:** A standard client-rendered Vite SPA serves an empty HTML shell, which risks slower Google indexing and Soft 404s.
- **Options:**
  1. **Build-Time Prerendering / SSG (Recommended):** Pre-generate HTML for public branch, scheme, semester, and subject pages.
  2. **Standard SPA + Dynamic Meta:** Simpler build, but weaker SEO and social link previews.
- **Recommendation:** Option 1 (Prerendering/SSG for public catalog routes).
- **Status:** **Pending Owner Approval**

---

## 7. Authentication Architecture (Phase 3)

- **Missing Information:** Preference between stateless JWT (with short-lived access + HTTP-only refresh cookie) vs. server-side sessions.
- **Recommendation:** Short-lived JWT Access Token + HTTP-only Secure Refresh Cookie (or server-side opaque session stored in MongoDB for easy revocation). See [AUTHENTICATION.md](../03_Technical_Architecture/AUTHENTICATION.md).
- **Status:** **Pending Owner Approval**

---

## 8. Monetization, Copyright & Data Retention Policies

- **Missing Information:** Target timeline for Google AdSense / premium notes, official copyright disclaimer text, and user data retention periods.
- **Why It Matters:** Vercel's free Hobby plan prohibits commercial use; AdSense requires substantial original text alongside PDFs and strict copyright compliance.
- **Status:** **Pending Owner Approval**
