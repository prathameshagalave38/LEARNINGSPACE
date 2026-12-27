# Content Upload Guidelines — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Content Upload Guidelines |
| **Project Name** | Learning Space |
| **Document ID** | DOC-CNT-004 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [CONTENT_VALIDATION.md](CONTENT_VALIDATION.md), [CONTENT_METADATA_SCHEMA.md](CONTENT_METADATA_SCHEMA.md), [FILE_STORAGE_STRATEGY.md](FILE_STORAGE_STRATEGY.md) |

---

## 1. File Naming Conventions

Standardized filenames prevent confusion and aid automated seeding:
- **Question Papers / Model Answers:** `{SubjectCode}_{Category}_{Session}_{Year}.pdf` (e.g., `313302_PYQ_Winter_2024.pdf`, `22412_ModelAnswer_Summer_2023.pdf`)
- **Syllabus / Manuals / Notes:** `{SubjectCode}_{Category}_{ShortTopicSlug}.pdf` (e.g., `313302_Notes_Unit1_RelationalModel.pdf`)
- Use alphanumeric characters, hyphens, and underscores only; avoid spaces and special symbols.

---

## 2. Mandatory Classification Checklist

Before publishing any resource, the uploader/admin must verify:
1. **Branch:** Matches one of the configured active branches.
2. **Scheme:** Explicitly verified as `K-Scheme` or `I-Scheme` (check subject code prefix and syllabus year).
3. **Semester:** Matches official MSBTE semester (1–6).
4. **Subject:** Linked to an existing `subject_id` and `subject_code`.
5. **Category:** Matches canonical enum (`syllabus`, `notes`, `pyq`, `model_answer`, `practical_manual`, `assignment`, `other`).
6. **Exam Year & Session:** Required for `pyq` and `model_answer` (`winter` or `summer` + 4-digit year).

---

## 3. Source & Copyright Review

- **Allowed:**
  - Official MSBTE syllabi, question papers, model answer papers, and lab manuals (categorized as `public_board` with source attribution).
  - Original self-created notes authored by the Learning Space team (`original`).
  - Openly licensed/permitted materials with documented attribution (`licensed`).
- **Strictly Prohibited:**
  - Scanned commercial textbooks, copyrighted reference books, or third-party paid notes scraped from competitors.

---

## 4. Duplicate & File Validation Rules

- **Format:** PDF only (`application/pdf` + `%PDF-` magic bytes).
- **Size Limit:** Recommended max **25 MB** per PDF (larger scans should be compressed before upload).
- **Duplicate Prevention:** Check `(storage_provider, storage_ref)` uniqueness and `(subject_id, category, exam_year, exam_session)` before creating a new record.
