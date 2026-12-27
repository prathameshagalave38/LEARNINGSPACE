# AI Development Rules — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | AI Development Rules |
| **Project Name** | Learning Space |
| **Document ID** | DOC-PM-003 |
| **Version** | 1.0.0 |
| **Status** | Mandatory for All AI Coding Agents |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [DECISIONS_LOG.md](DECISIONS_LOG.md), [API_DOCUMENTATION.md](../03_Technical_Architecture/API_DOCUMENTATION.md), [DATABASE_DESIGN.md](../03_Technical_Architecture/DATABASE_DESIGN.md), [SECURITY.md](../03_Technical_Architecture/SECURITY.md) |

---

## Mandatory Rules for AI Coding Agents

1. **Read Documentation First:** Before writing or editing code, read `README.md`, `PROJECT_SCOPE.md`, `OPEN_QUESTIONS.md`, and the relevant module specs (`FRD.md`, `DATABASE_DESIGN.md`, `API_DOCUMENTATION.md`, `SECURITY.md`).
2. **Follow Confirmed Decisions:** Respect confirmed stack and storage choices (React/Vite/Tailwind, FastAPI, MongoDB Atlas, Google Drive + Cloudflare R2 only).
3. **Never Silently Change Architecture:** Do not swap databases, add S3/Supabase Storage, or replace FastAPI/React without an owner-approved ADR.
4. **Never Invent API Contracts:** Implement endpoints strictly matching `API_DOCUMENTATION.md`. If a contract needs adjustment, update the doc and ask for approval.
5. **Never Modify Unrelated Modules:** Keep changes scoped to the assigned task.
6. **Never Expose Secrets:** Never hardcode credentials, DB URIs, R2 keys, or Drive Service Account JSON in code, tests, or logs.
7. **Follow Database Schema:** Match collection names, field types, and indexes in `DATABASE_DESIGN.md`.
8. **Follow Security Requirements:** Enforce server-side RBAC, Pydantic validation, NoSQL injection prevention, and `%PDF-` magic-byte checks.
9. **Write Maintainable Code:** Avoid duplicate logic; keep functions small, typed, and well-structured.
10. **Test Every Feature:** Write and run unit/integration tests; never claim a test passed without executing it.
11. **Update Documentation:** Sync `API_DOCUMENTATION.md`, `DATABASE_DESIGN.md`, `CHANGELOG.md`, and `TEST_CASES.md` when code changes.
12. **Transparent Reporting:** Always report changed files, assumptions made, and any unresolved issues.
13. **Avoid Unnecessary Dependencies:** Do not add heavy libraries (e.g., Redis, ORMs, extra storage SDKs) unless justified and approved.
14. **Respect Phase Boundaries:** Do not implement Phase 2–6 features (e.g., AI quizzes, AdSense, payments) during Phase 1 MVP work.
15. **Ask Before Major Changes:** Any unresolved item in `OPEN_QUESTIONS.md` requires explicit Project Owner approval before implementation.

---

## Pre-Development Checklist
- [ ] Confirmed relevant `OPEN_QUESTIONS.md` items are resolved.
- [ ] Verified target API contract in `API_DOCUMENTATION.md`.
- [ ] Verified target MongoDB schema & indexes in `DATABASE_DESIGN.md`.
- [ ] Verified security & RBAC rules in `SECURITY.md` and `AUTHORIZATION_AND_ROLES.md`.

## Post-Development Checklist
- [ ] All unit & integration tests executed and passing.
- [ ] Linter and type checks passing (`ruff`, `eslint`, `tsc`).
- [ ] Zero secrets or `.env` files committed.
- [ ] Documentation updated and changed files reported accurately.
