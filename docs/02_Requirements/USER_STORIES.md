# User Stories — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | User Stories |
| **Project Name** | Learning Space |
| **Document ID** | DOC-REQ-004 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [FRD.md](FRD.md), [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md), [USER_STORIES.md](USER_STORIES.md) |

---

## 1. Guest Visitor / Student (Phase 1 — MVP)

- **US-001:** As a **student**, I want to select my engineering branch, scheme (K-Scheme or I-Scheme), and semester, so that I only see subjects relevant to my current curriculum.
- **US-002:** As a **student**, I want to view all resource categories (Syllabus, Notes, PYQs, Model Answers, Practical Manuals) for a subject, so that I can quickly find what I need for exam prep.
- **US-003:** As a **student**, I want to filter question papers and model answers by exam year and session (Winter/Summer), so that I can practice recent papers systematically.
- **US-004:** As a **student**, I want to search by subject name or subject code (e.g., `313302`), so that I can jump directly to a subject without clicking through multiple menus.
- **US-005:** As a **student**, I want to open or download PDFs cleanly on my mobile phone, so that I can study anywhere without broken links.
- **US-006:** As a **student**, I want to report a broken PDF link or missing exam paper, so that administrators can fix or upload it.

---

## 2. Administrator & Content Manager (Phase 2)

- **US-007:** As an **administrator**, I want to add, edit, or disable branches, schemes, and subjects via configuration/admin tools, so that curriculum updates do not require code changes.
- **US-008:** As a **content manager**, I want to upload self-created notes to Cloudflare R2 and attach metadata, so that students can access high-quality original notes securely.
- **US-009:** As a **content manager**, I want to link Google Drive MSBTE PDFs with subject, scheme, year, and session metadata, so that the existing PDF collection is searchable.
- **US-010:** As an **administrator**, I want to review user-reported broken links and content gaps, so that I can maintain platform accuracy.

---

## 3. Authenticated Student (Phase 3–4)

- **US-011:** As a **student**, I want to register and verify my email securely, so that I can save my preferences across devices.
- **US-012:** As a **student**, I want to reset my forgotten password via email, so that I can regain access to my account safely.
- **US-013:** As a **student**, I want to bookmark important subjects and PDFs (Phase 4), so that I can revisit them quickly before exams.
- **US-014:** As a **student**, I want to see my recently viewed resources (Phase 4), so that I can resume studying where I left off.

---

## 4. Future Contributor (Phase 6 — Post-MVP)

- **US-015:** As a **teacher or verified contributor**, I want to submit study notes for admin review, so that students benefit from faculty-curated materials.
