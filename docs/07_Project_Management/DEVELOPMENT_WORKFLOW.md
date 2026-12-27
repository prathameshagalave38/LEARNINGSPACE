# Development Workflow — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Development Workflow |
| **Project Name** | Learning Space |
| **Document ID** | DOC-PM-002 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [AI_DEVELOPMENT_RULES.md](AI_DEVELOPMENT_RULES.md), [QUALITY_STANDARDS.md](../05_Quality_Assurance/QUALITY_STANDARDS.md), [CHANGELOG.md](CHANGELOG.md) |

---

## 1. Git Branching Strategy (GitHub Flow)
- `main`: Always deployable production branch (protected; requires PR + passing CI).
- `feat/<short-name>`: New features (e.g., `feat/r2-presigned-urls`).
- `fix/<short-name>`: Bug fixes (e.g., `fix/search-regex-escape`).
- `docs/<short-name>`: Documentation updates.

## 2. Commit Conventions (Conventional Commits)
Use `<type>(<scope>): <summary>`:
- `feat(api): add subject search endpoint`
- `fix(storage): handle Drive 404 gracefully`
- `docs(db): update resources index schema`
- `test(auth): add login rate-limit integration test`

## 3. Pull Request & Review Process
1. Run linters (`ruff`, `eslint`) and automated tests (`pytest`, `vitest`) locally.
2. Open PR linking the relevant Task ID (`T-xxx`) or Requirement ID (`FR-xxx`).
3. Verify no `.env` or secret files are staged.
4. Update affected docs (`API_DOCUMENTATION.md`, `DATABASE_DESIGN.md`, `CHANGELOG.md`) in the same PR.
5. Merge via Squash & Merge after CI passes and review approval.
