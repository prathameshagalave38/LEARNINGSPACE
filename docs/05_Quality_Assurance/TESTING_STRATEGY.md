# Testing Strategy — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Testing Strategy |
| **Project Name** | Learning Space |
| **Document ID** | DOC-QA-001 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [TEST_PLAN.md](TEST_PLAN.md), [TEST_CASES.md](TEST_CASES.md), [QUALITY_STANDARDS.md](QUALITY_STANDARDS.md) |

---

## 1. Testing Pyramid & Scope

Learning Space adopts a pragmatic, automated-first testing pyramid:

1. **Unit Tests (Fast, Isolated):**
   - **Backend (`pytest`):** Test Pydantic validators, filename/slug sanitizers, presigned URL parameter builders, RBAC dependency logic, and error mapping.
   - **Frontend (`Vitest` + `React Testing Library`):** Test state helpers, URL builders, search query formatting, and component rendering logic.
2. **Integration & API Tests (`pytest` + `httpx.AsyncClient`):**
   - Test FastAPI endpoints end-to-end against a test MongoDB database (with mocked Google Drive / R2 clients where external network calls are undesirable in CI).
3. **End-to-End (E2E) Tests (`Playwright`):**
   - Verify critical user journeys in a real browser (Branch → Scheme → Semester → Subject → PDF Access, Search, Admin Login/Upload in Phase 2).
4. **Security, Performance & Compatibility Testing:**
   - **Security:** Verify RBAC (401/403), rate limiting (429), NoSQL injection resistance, and PDF magic-byte validation.
   - **Performance:** Smoke load check (e.g., `k6` or `locust`) to validate p95 latency targets under [NFR.md](../02_Requirements/NFR.md).
   - **Compatibility:** Responsive checks across mobile (360px), tablet (768px), and desktop viewports in Chrome/Safari/Firefox/Edge.
   - **Regression:** Run unit + API integration suite on every Pull Request via GitHub Actions.
