# Assumptions and Constraints — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Assumptions and Constraints |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OVW-006 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md), [DECISIONS_LOG.md](../07_Project_Management/DECISIONS_LOG.md), [PROJECT_SCOPE.md](PROJECT_SCOPE.md) |

---

## 1. Confirmed Decisions

These decisions are treated as binding project constraints:

1. **Project Name:** Learning Space.
2. **Primary Target Audience:** MSBTE diploma engineering students in Maharashtra, India.
3. **Hybrid Storage Strategy:**
   - **Google Drive** is used for MSBTE study materials, previous year question papers, model answer papers, and other collected educational PDFs.
   - **Cloudflare R2** is used for self-created educational notes, personal notes, and platform-managed files.
   - **Amazon S3** and **Supabase Storage** are **excluded** from initial implementation and considered only for genuine future requirements.
4. **UI/UX Exclusion in Phase 0:** Visual design, colors, typography, layouts, wireframes, and frontend components are not finalized and are excluded from current documentation.
5. **No Development in Phase 0:** Only analysis, research, planning, and documentation are in scope.
6. **Version Control:** Git and GitHub.

---

## 2. User-Provided Planning Estimates (Not Live-Verified)

- **Existing PDF Collection:** ~1,418 MSBTE PDF files totaling ~225.70 MB.
- **Google Drive Storage:** ~15.9 GB used out of 5 TB available.
- **Initial Branch Count:** 7 diploma engineering branches (exact list not yet verified).
- **Initial Paper Coverage:** Recent I-Scheme papers (~2 years where available) and older K-Scheme papers (~5–7 years where available — *Note: K-Scheme is newer than I-Scheme in MSBTE's NEP 2020 rollout; see Section 5 below*).

---

## 3. Preferred Technology Direction

- **Frontend:** React + Vite + Tailwind CSS.
- **Backend:** Python + FastAPI.
- **Database:** MongoDB Atlas.
- **Frontend Hosting:** Vercel.
- **Backend Hosting:** To be evaluated and confirmed (Render, Railway, Fly.io, Google Cloud Run).

---

## 4. Technical & Business Assumptions

| ID | Category | Assumption | Impact if False |
| :--- | :--- | :--- | :--- |
| **ASM-001** | Content | The ~1,418 PDFs are already organized or can be mapped to Branch, Scheme, Semester, Subject, and Category during initial seeding. | Requires manual/semi-automated classification effort before MVP launch. |
| **ASM-002** | Storage | The Project Owner has administrative access to the Google Drive account to create a Google Cloud Service Account or share folders for API access. | Without API/folder sharing, backend cannot verify link health or proxy files. |
| **ASM-003** | Hosting | Initial MVP traffic fits within MongoDB Atlas M0 (512 MB, 500 connections, 100 ops/sec) and Cloudflare R2 Free Tier (10 GB, 10M reads/mo). | Requires earlier upgrade to paid tiers (e.g., Atlas M2/M10). |
| **ASM-004** | Access | Public educational resources (question papers, syllabi, model answers) can be browsed by students without mandatory login in Phase 1. | If login is required for all downloads, Phase 3 Auth must move into Phase 1. |
| **ASM-005** | Legal | Official MSBTE question papers/syllabi are shared for non-commercial educational reference in Phase 1. | Copyright takedown requests would require immediate removal workflows. |

---

## 5. Identified Conflicts / Clarifications Needed

- **K-Scheme vs. I-Scheme Timeline Note:** The initial project brief mentioned *"Recent I-Scheme examination papers for approximately the last two years, where available"* and *"Older K-Scheme papers for approximately five to seven years, where available."* Official MSBTE documentation indicates **I-Scheme** preceded **K-Scheme** (which was introduced under NEP 2020). This may be an inverted phrasing in the initial notes and is flagged in [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md) for owner confirmation.

---

## 6. Project Constraints

1. **Cost Constraint:** Minimize infrastructure costs during MVP; avoid premature paid services where free tiers suffice, while documenting free-tier risks (e.g., sleep policies, Vercel Hobby non-commercial restriction).
2. **Simplicity Constraint:** Do not introduce Redis, microservices, Elasticsearch, or extra storage providers unless justified by real bottlenecks.
3. **Security Constraint:** Never expose Google Drive service account keys, Cloudflare R2 credentials, or database URIs to the client.
4. **Data Accuracy Constraint:** Never fabricate missing subject codes, years, or papers; explicitly mark gaps.

---

## 7. External Dependencies

- Google Drive API availability and quota limits.
- Cloudflare R2 availability and S3-compatible API stability.
- MongoDB Atlas M0 cluster availability.
- Vercel and selected backend hosting provider uptime.
- MSBTE official curriculum/syllabus publications for accurate taxonomy mapping.
