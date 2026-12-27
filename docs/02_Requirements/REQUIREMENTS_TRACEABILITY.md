# Requirements Traceability Matrix — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Requirements Traceability Matrix |
| **Project Name** | Learning Space |
| **Document ID** | DOC-REQ-006 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [BRD.md](../01_Project_Overview/BRD.md), [PRD.md](../01_Project_Overview/PRD.md), [FRD.md](FRD.md), [SRS.md](SRS.md), [TEST_CASES.md](../05_Quality_Assurance/TEST_CASES.md) |

---

| Business Req | Product Req | Functional Req | System Req | Technical Component | Acceptance Criteria | Test Case(s) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| BR-001, BR-006 | PR-001, PR-005 | FR-001, FR-002 | SR-001 | MongoDB `branches`, FastAPI `/branches` | AC-001, AC-002, AC-003 | TC-001, TC-002, TC-003 |
| BR-007 | PR-002 | FR-003, FR-004 | SR-001, SR-002 | MongoDB `schemes`, `subjects`, FastAPI filters | AC-004 | TC-004 |
| BR-001, BR-009 | PR-001, PR-002 | FR-005, FR-006 | SR-001, SR-002 | MongoDB `subjects`, `resources` | AC-001, AC-005 | TC-005, TC-006 |
| BR-002, BR-008 | PR-003 | FR-007 | SR-004, SR-005, SR-006 | Hybrid Storage Service (Drive + R2 `boto3`) | AC-006, AC-007 | TC-007, TC-008, TC-015 |
| BR-001, BR-003 | PR-004 | FR-008 | SR-003 | MongoDB text/prefix indexes, `/search` API | AC-008 | TC-009 |
| BR-003, BR-010 | PR-006 | — | SR-007 | Vite SSG/Prerender, `sitemap.xml`, `robots.txt` | — | TC-010 |
| BR-004 | PR-007 | FR-012 | SR-010 | MongoDB `resource_reports`, `/reports` API | AC-014 | TC-014 |
| BR-004 | PR-008 | FR-011 | SR-009, SR-010, SR-012 | Admin API, RBAC middleware, `audit_logs` | AC-012, AC-013 | TC-012, TC-013 |
| BR-005 | PR-009 | FR-009, FR-010 | SR-008 | Auth service, Argon2id, JWT/Session, Email API | AC-009, AC-010, AC-011 | TC-011 |
| BR-004 | — | FR-013 | SR-011 | FastAPI global exception handlers | AC-015 | TC-016 |
