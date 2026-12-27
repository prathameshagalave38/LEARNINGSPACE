# Subject Taxonomy — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Subject Taxonomy |
| **Project Name** | Learning Space |
| **Document ID** | DOC-CNT-002 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [CONTENT_STRUCTURE.md](CONTENT_STRUCTURE.md), [OPEN_QUESTIONS.md](../01_Project_Overview/OPEN_QUESTIONS.md), [DATABASE_DESIGN.md](../03_Technical_Architecture/DATABASE_DESIGN.md) |

---

## 1. Configuration-Driven Approach

Branches, schemes, semesters, and resource categories **must never be hardcoded** into frontend components or backend conditional branches (`if branch == "CO": ...`). Instead:
- Branches and schemes are stored in MongoDB (`branches`, `schemes` collections) with `is_active` and `display_order` flags.
- Adding, renaming, disabling, or reordering a branch requires only a database/admin update.

---

## 2. Engineering Branches (Pending Confirmation of Exact 7)

MSBTE offers multiple diploma engineering branches, including commonly known codes such as `CO`/`CM` (Computer), `IF` (Information Technology), `ME` (Mechanical), `CE` (Civil), `EE` (Electrical), `EJ`/`ET` (Electronics & Telecommunication), `AE` (Automobile), and `AI` (AI & Data Science).

> **Important:** The exact 7 branches included in Learning Space's initial launch are **Pending Owner Approval** (see [OPEN_QUESTIONS.md](../01_Project_Overview/OPEN_QUESTIONS.md)). Do not hardcode or assume the final 7-branch list until confirmed from the existing Drive collection.

---

## 3. Schemes & Examination Sessions

- **Schemes:**
  - `K-Scheme` (NEP 2020-aligned; 6-digit codes such as `31xxxx` observed in official MSBTE materials).
  - `I-Scheme` (Pre-NEP 2020; 5-digit codes such as `22xxx` observed in official MSBTE materials).
- **Examination Sessions:**
  - `winter`: Typically conducted Nov–Dec (primarily odd semesters 1, 3, 5 + backlogs).
  - `summer`: Typically conducted Apr–May (primarily even semesters 2, 4, 6 + backlogs).
  - `none`: Applicable for non-exam resources (e.g., Syllabus, Study Notes, Practical Manuals).

---

## 4. Resource Categories (Canonical Enum)

| Key | Display Label | Typical Storage Provider |
| :--- | :--- | :--- |
| `syllabus` | Syllabus | Google Drive |
| `notes` | Study Notes | Cloudflare R2 (self-created) / Google Drive |
| `pyq` | Previous Year Question Papers | Google Drive |
| `model_answer` | Model Answer Papers | Google Drive |
| `practical_manual` | Practical Manuals | Google Drive |
| `assignment` | Assignments | Cloudflare R2 / Google Drive |
| `other` | Other Educational Resources | Cloudflare R2 / Google Drive |

---

## 5. Content Gap Tracking Strategy

Because historical coverage is incomplete across years and sessions, the catalog should explicitly support gap visibility:
1. Every active `subject` record represents a target curriculum unit.
2. Admin reports/queries can identify subjects missing `syllabus` or missing recent `pyq` / `model_answer` records for a given `(exam_year, exam_session)`.
3. In the public UI, empty categories display a transparent *"Not yet available"* state with an option to request/report missing content.
