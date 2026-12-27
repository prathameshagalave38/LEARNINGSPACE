# Content Structure — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Content Structure |
| **Project Name** | Learning Space |
| **Document ID** | DOC-CNT-001 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [SUBJECT_TAXONOMY.md](SUBJECT_TAXONOMY.md), [CONTENT_METADATA_SCHEMA.md](CONTENT_METADATA_SCHEMA.md), [DATABASE_DESIGN.md](../03_Technical_Architecture/DATABASE_DESIGN.md) |

---

## 1. Educational Hierarchy

Learning Space organizes all academic resources using the following canonical hierarchy:

`Education Program → Engineering Branch → Academic Year (optional/derived) → Scheme → Semester → Subject → Resource Category → Resource File`

| Level | Example | Required? | Notes |
| :--- | :--- | :---: | :--- |
| **1. Education Program** | `Diploma Engineering (MSBTE)` | Yes | Defaults to `diploma` in Phase 1; allows future expansion (e.g., Degree, Other Boards). |
| **2. Engineering Branch** | `Computer Engineering (CO)` | Yes | 7 initial branches, configuration-driven. |
| **3. Academic Year** | `Year 1 / Year 2 / Year 3` | Optional | Derived from Semester (`Sem 1–2 = Year 1`, `Sem 3–4 = Year 2`, `Sem 5–6 = Year 3`); displayed when helpful. |
| **4. Scheme** | `K-Scheme`, `I-Scheme` | Yes | Strictly isolates curricula so students do not mix schemes. |
| **5. Semester** | `Semester 1` to `Semester 6` | Yes | Odd semesters (1, 3, 5) map to Winter cycle; Even semesters (2, 4, 6) map to Summer cycle. |
| **6. Subject** | `313302 - Database Management System` | Yes | Uniquely scoped by `(scheme_id, branch_id, subject_code)`. |
| **7. Resource Category** | `PYQ`, `Model Answer`, `Notes`, `Syllabus`, `Practical Manual`, `Assignment`, `Other` | Yes | Standardized enum across the platform. |
| **8. Resource File** | `313302_PYQ_Winter_2024.pdf` | Yes | Stored in Google Drive (MSBTE PDFs) or Cloudflare R2 (self-created notes). |

---

## 2. Handling Structural Differences Across Schemes

- **I-Scheme vs. K-Scheme:** MSBTE's **K-Scheme** (aligned with NEP 2020) uses updated 6-digit course codes (e.g., `31xxxx`), introduces multiple entry/exit points, life skills, and structured 5th-sem Internship (ITR) / 6th-sem Capstone Project (CPE) milestones, whereas **I-Scheme** uses 5-digit codes (e.g., `22xxx`).
- **Design Impact:** Subjects are **never shared across schemes by name alone**. Each `(scheme, branch, subject_code)` is modeled as a distinct subject record in MongoDB, ensuring accurate syllabi and paper mapping even when a subject name is similar across schemes.
