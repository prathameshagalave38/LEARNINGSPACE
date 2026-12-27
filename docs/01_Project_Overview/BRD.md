# Business Requirements Document (BRD) — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Business Requirements Document |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OVW-003 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [PROJECT_CHARTER.md](PROJECT_CHARTER.md), [PRD.md](PRD.md), [PROJECT_SCOPE.md](PROJECT_SCOPE.md), [RISK_ASSESSMENT.md](../08_Research/RISK_ASSESSMENT.md) |

---

## 1. Business Background

MSBTE diploma engineering students in Maharashtra represent a large, recurring student base across two annual examination cycles (Winter and Summer). Existing resource platforms often suffer from poor organization, aggressive ad placements, outdated I-Scheme/K-Scheme mixing, or broken links. **Learning Space** aims to capture this audience by offering a structured, trustworthy, and low-friction educational platform.

---

## 2. Business Problem

1. **Lack of Trustworthy Centralization:** Students cannot easily verify whether a downloaded paper matches their current scheme (K-Scheme vs. I-Scheme) and subject code.
2. **High Maintenance Overhead for Informal Sharing:** Managing PDFs via WhatsApp/Telegram or raw Google Drive folders does not scale, lacks searchability, and provides no analytics or monetization path.
3. **Sustainability:** Operating a platform requires balancing near-zero initial infrastructure costs with a clear path to future sustainability (ads or premium offerings).

---

## 3. Business Objectives

| ID | Objective |
| :--- | :--- |
| **BR-001** | Establish Learning Space as a centralized, reliable educational resource platform for MSBTE diploma students. |
| **BR-002** | Minimize initial infrastructure and storage costs by leveraging a staged hybrid storage model (Google Drive + Cloudflare R2) and free/low-cost cloud tiers. |
| **BR-003** | Build organic search traffic (SEO) to acquire students without paid marketing spend. |
| **BR-004** | Maintain strict content accuracy, metadata hygiene, and copyright awareness to protect long-term platform viability. |
| **BR-005** | Design the platform to support future monetization (Google AdSense, premium resources) without compromising Phase 1 launch speed. |

---

## 4. Business Requirements

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **BR-006** | The platform shall support 7 initial diploma engineering branches via configuration, allowing branches to be added or disabled without code rewrites. | Must Have |
| **BR-007** | The platform shall clearly distinguish K-Scheme and I-Scheme materials, as well as Winter and Summer exam sessions. | Must Have |
| **BR-008** | Collected MSBTE PDFs (~1,418 initial files) shall be stored in Google Drive, while self-created notes shall be stored in Cloudflare R2. | Must Have |
| **BR-009** | The platform shall track missing resources (content gaps) systematically so content managers can prioritize collection. | Should Have |
| **BR-010** | Public educational pages shall be indexable by search engines to support organic growth. | Must Have |
| **BR-011** | Future monetization features shall not be enabled at MVP launch, but architecture and content structure must remain compliant with AdSense and privacy norms. | Should Have |

---

## 5. Operating Model

- **Content Acquisition Model:**
  - *Collected Academic Materials:* Official MSBTE syllabi, previous year question papers, and model answer papers sourced from public/institutional archives and organized in Google Drive.
  - *Platform-Created Materials:* Original study notes, summaries, and curated guides created by the project team/contributors and stored in Cloudflare R2.
- **Content Management Responsibilities:**
  - Phase 1: Project Owner / designated technical maintainer seeds and verifies initial catalog metadata.
  - Phase 2+: Designated Content Managers/Admins use the Admin CMS to upload, tag, and validate resources.

---

## 6. Cost Considerations

*(Verified pricing tiers as of December 2026; subject to provider changes. See [TECHNOLOGY_EVALUATION.md](../03_Technical_Architecture/TECHNOLOGY_EVALUATION.md).)*

| Component | Initial Tier | Cost Estimate | Scaling Trigger |
| :--- | :--- | :--- | :--- |
| **Frontend Hosting (Vercel)** | Hobby / Free (non-commercial) or Pro | \$0 (non-commercial) / \$20/mo (commercial) | Commercial monetization (e.g., AdSense) requires Vercel Pro or alternative host. |
| **Backend Hosting** | Render / Railway / Fly.io / Cloud Run | \$0 – \$5–\$10/mo | Cold starts on free tiers; traffic growth or always-on requirement. |
| **Database (MongoDB Atlas)** | M0 Free Tier (512 MB, 500 conns) | \$0/mo | Exceeding 512 MB data+indexes or 100 ops/sec. |
| **Google Drive** | Existing account (~15.9 GB / 5 TB reported) | \$0 incremental | API quota limits or Drive sharing restrictions. |
| **Cloudflare R2** | Free Tier (10 GB storage, 10M Class A, 10M Class B, \$0 egress) | \$0/mo | Exceeding 10 GB storage or 10M monthly reads. |
| **Domain Name** | Custom domain (e.g., `.in` / `.com`) | ~\$10–\$15/year (TBD) | Annual renewal. |

> **Important Note on Vercel Hobby Tier:** Vercel's free Hobby plan is restricted to non-commercial personal use. Enabling Google AdSense or paid features later will require upgrading to a commercial plan (e.g., Vercel Pro) or migrating frontend hosting.

---

## 7. Monetization Possibilities (Future Phase — Post-MVP)

1. **Google AdSense / Display Advertising:**
   - *Policy Requirement:* Google AdSense strictly penalizes "Low Value Content" (pages with only a download button and minimal text) and unauthorized copyrighted PDFs. To qualify, subject and resource pages must include meaningful original editorial context (e.g., syllabus overview, exam weightage, study tips) and respect copyright boundaries.
2. **Premium Educational Resources:**
   - Curated, self-created smart notes, solved unit-wise question banks, or exam crash guides hosted on Cloudflare R2 (similar to competitor micro-transaction models).
3. **Privacy & Legal Considerations:**
   - Any user data collection, cookies, or ad tracking in India must consider the **Digital Personal Data Protection Act (DPDP Act), 2023** (consent, clear privacy policy, minimal data collection) and GDPR/AdSense consent requirements if applicable.

---

## 8. Business Constraints & Risks

- **No Premature Complexity:** Must avoid over-engineering (e.g., integrating S3 or Supabase Storage at launch).
- **Incomplete Content:** Initial collection does not cover 100% of all subjects/years; platform must communicate availability transparently.
- **Copyright Risk:** Distributing third-party textbooks or copyrighted commercial guides is strictly prohibited. Only official board papers/syllabi (with appropriate attribution/fair-use framing) and original self-created notes should be hosted.

---

## 9. Business Success Metrics (Proposed)

- **Catalog Coverage:** % of core subjects across the 7 initial branches with at least syllabus + 2 years of papers.
- **Organic Search Growth:** Indexed pages in Google Search Console and monthly organic clicks.
- **Operational Cost:** Maintain MVP monthly infrastructure cost at or near \$0–\$10/month prior to monetization.
