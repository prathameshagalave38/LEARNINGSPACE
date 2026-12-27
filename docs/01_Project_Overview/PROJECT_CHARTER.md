# Project Charter — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Project Charter |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OVW-001 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [PRD.md](PRD.md), [BRD.md](BRD.md), [PROJECT_SCOPE.md](PROJECT_SCOPE.md), [ROADMAP.md](ROADMAP.md), [ASSUMPTIONS_AND_CONSTRAINTS.md](ASSUMPTIONS_AND_CONSTRAINTS.md) |

---

## 1. Project Background

Diploma engineering students in Maharashtra, particularly those enrolled under the Maharashtra State Board of Technical Education (MSBTE), rely heavily on past question papers, official model answer papers, syllabi, practical manuals, and subject notes for semester exam preparation. Currently, these resources are scattered across informal WhatsApp/Telegram groups, personal cloud drives, and ad-heavy third-party blogs. The transition from the older **I-Scheme** to the NEP 2020-aligned **K-Scheme** has compounded student confusion due to changed subject codes, restructured semesters, and mixed file repositories.

**Learning Space** is initiated to consolidate these materials into a structured, reliable, and scalable web platform.

---

## 2. Project Purpose

To design, build, and operate a centralized web-based educational resource platform that enables diploma engineering students to discover, preview, and access verified academic materials organized by Engineering Branch, Scheme, Semester, Subject, and Resource Category.

---

## 3. Vision and Mission

- **Vision:** To become the most trusted, well-organized, and accessible digital academic resource hub for diploma students across Maharashtra, with an architecture capable of expanding to additional educational programs.
- **Mission:** Eliminate the friction of finding accurate, scheme-specific study materials by providing a clean, mobile-friendly, configuration-driven platform backed by reliable cloud storage and transparent content verification.

---

## 4. Problem Statement

Students face recurring challenges when preparing for MSBTE semester examinations:
1. **Fragmentation:** Study materials are dispersed across messaging apps, personal drives, and inconsistent websites.
2. **Scheme Confusion:** Mixing of K-Scheme and I-Scheme papers and notes leads to studying outdated syllabi.
3. **Missing Context:** Files often lack clear subject codes, examination sessions (Winter/Summer), or verification status.
4. **Poor Mobile Experience:** Many existing portals are cluttered with intrusive ads or broken download links on mobile browsers.

---

## 5. Project Objectives

1. **Centralized Repository:** Establish a single platform for diploma educational resources.
2. **Structured Taxonomy:** Implement a configurable hierarchy (`Program → Branch → Academic Year (where applicable) → Scheme → Semester → Subject → Resource Category → Resource File`).
3. **Hybrid Storage Architecture:** Integrate Google Drive (for collected MSBTE PDFs) and Cloudflare R2 (for self-created notes and platform-managed files) without unnecessary infrastructure bloat.
4. **Cross-Device Accessibility:** Support mobile, tablet, and desktop browsers seamlessly.
5. **Maintainable & Scalable Stack:** Build on React + Vite + Tailwind CSS, Python + FastAPI, and MongoDB Atlas.
6. **Security & Governance:** Implement secure authentication, role-based access control (RBAC), and content validation workflows.
7. **Future Readiness:** Prepare architectural foundations for SEO discoverability, admin content management, student personalization, and compliant future monetization.

---

## 6. Stakeholders

| Stakeholder | Role / Interest | Engagement Level |
| :--- | :--- | :--- |
| **Project Owner** | Product vision, final approvals, content ownership, budget decisions | High (Decision Maker) |
| **Primary Users (Students)** | MSBTE diploma students seeking exam papers, model answers, and notes | High (End Users) |
| **Content Administrators / Managers** | Uploading, tagging, validating, and maintaining resource accuracy | High (Operational) |
| **Development Team / AI Coding Agents** | Implementing, testing, and documenting the platform | High (Execution) |
| **Future Contributors / Teachers** | Potential future role for contributing verified notes (post-MVP) | Low (Future Phase) |

---

## 7. Initial Resources (User-Provided Planning Estimates)

- **Existing Academic Collection:** Approximately **1,418 MSBTE PDF files** totaling approximately **225.70 MB**.
- **Google Drive Storage:** Reported as approximately **15.9 GB used out of 5 TB** available on the project's Google Drive account.
- **Note:** These figures are user-provided planning estimates, not live-verified storage metrics.
- **Initial Branch Coverage:** Designed to accommodate **7 diploma engineering branches** via a configuration-based taxonomy (exact branch list pending owner confirmation; see [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md)).

---

## 8. Major Deliverables

| Phase | Major Deliverables |
| :--- | :--- |
| **Phase 0 (Current)** | Complete, interconnected software documentation suite (`docs/01_*` through `docs/08_*` and `README.md`). |
| **Phase 1 (MVP)** | Public resource discovery platform (Branch → Scheme → Semester → Subject → Category → PDF Access), FastAPI backend, MongoDB Atlas schema, hybrid Drive/R2 integration, SEO foundation. |
| **Phase 2** | Admin/Content Management System for resource upload, metadata editing, and validation. |
| **Phase 3** | User authentication (registration, email verification, login, password reset). |
| **Phase 4** | Student personalization (bookmarks, recently viewed, user profiles). |
| **Phase 5–6** | Advanced search, SEO enhancements, analytics, and future AI/assessment features. |

---

## 9. High-Level Milestones

*(No fixed calendar dates are invented; milestones are sequenced by phase dependency.)*

- **M0:** Documentation & Architecture Sign-Off (Completion of Phase 0 + Owner approval of `OPEN_QUESTIONS.md`).
- **M1:** UI/UX Design Finalization (Separate design phase outside Phase 0).
- **M2:** Core Backend, Database & Hybrid Storage Integration Ready.
- **M3:** MVP Public Resource Platform Launch (Phase 1).
- **M4:** Admin CMS & Content Validation Workflow Launch (Phase 2).
- **M5:** User Accounts & Personalization Launch (Phases 3–4).

---

## 10. Success Criteria

- **Catalog Completeness:** Initial ~1,418 PDFs indexed with accurate branch, scheme, semester, subject, and session metadata, with a clear gap-tracking process for missing papers.
- **Discovery Efficiency:** A student can locate a target subject's question paper or model answer within 3–4 navigation steps or a single search query.
- **Reliability:** Zero exposed storage credentials; graceful fallback/error reporting when external storage links fail.
- **Maintainability:** Adding a new branch, scheme, or subject requires configuration/database updates rather than code changes.

---

## 11. Major Risks

1. **Copyright & AdSense Compliance:** Hosting third-party/board PDFs without clear fair-use/public-record framing or thin wrapper pages may block future Google AdSense approval.
2. **Google Drive Reliability & Quotas:** Treating Google Drive as a direct CDN can cause rate-limiting (HTTP 429/403) or broken links under high traffic.
3. **Curriculum Accuracy:** Misclassifying K-Scheme vs. I-Scheme subjects or missing exam sessions erodes student trust.
4. **Free-Tier Hosting Limits:** Backend sleep policies (e.g., Render free tier 15-min idle spin-down) or MongoDB Atlas M0 limits (512 MB storage, 100 ops/sec) can degrade user experience if unmonitored.

*(Full risk register in [RISK_ASSESSMENT.md](../08_Research/RISK_ASSESSMENT.md)).*

---

## 12. Approval and Ownership Assumptions

- All architectural recommendations in Phase 0 documentation are **Proposed** until explicitly approved by the Project Owner.
- The Project Owner retains final authority over branch lists, public vs. authenticated access rules, backend hosting selection, and monetization timing.
