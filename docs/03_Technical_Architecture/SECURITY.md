# Security Architecture — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Security Architecture |
| **Project Name** | Learning Space |
| **Document ID** | DOC-ARC-008 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [AUTHENTICATION.md](AUTHENTICATION.md), [AUTHORIZATION_AND_ROLES.md](AUTHORIZATION_AND_ROLES.md), [ENVIRONMENT_VARIABLES.md](../06_Deployment_And_Operations/ENVIRONMENT_VARIABLES.md) |

---

## 1. Security Posture Statement

This document defines planned OWASP-aligned security controls. **Documenting these controls does not mean the system is secure**; every control must be implemented, verified in code review, and tested before production release.

---

## 2. OWASP-Aligned Controls

| Domain | Planned Control |
| :--- | :--- |
| **Authentication & Passwords** | Argon2id password hashing; short-lived JWTs; `HttpOnly; Secure; SameSite=Lax` refresh cookies; rate-limited login/reset endpoints. |
| **Authorization** | Server-side RBAC dependencies on all admin/user routes; object ownership checks to prevent IDOR. |
| **Input Validation** | Strict Pydantic v2 schemas for all query/path/body inputs; explicit field length limits and enum constraints. |
| **NoSQL Injection** | Never pass raw user dicts directly into MongoDB `$where`, `$regex`, or filter operators; construct typed queries via validated Pydantic fields and escape regex metacharacters in search queries. |
| **XSS Prevention** | React's default DOM escaping; avoid `dangerouslySetInnerHTML`; set `Content-Security-Policy` (CSP) and `X-Content-Type-Options: nosniff` headers. |
| **CSRF Protection** | Refresh cookies use `SameSite=Lax` (or `Strict`) plus custom header / origin verification on `/auth/refresh` and `/auth/logout`. |
| **CORS** | Explicit allowlist of Vercel production/preview origins (`ALLOWED_ORIGINS`); never use `allow_origins=["*"]` with `allow_credentials=True`. |
| **Rate Limiting** | Per-IP rate limits on `/search`, `/reports`, `/resources/{id}/access`, and `/auth/*` endpoints. |
| **File Access & Upload Security** | R2 buckets remain private by default, accessed via short-lived SigV4 presigned URLs. Admin uploads validate `Content-Type`, `%PDF-` magic bytes, and max file size (e.g., 25 MB). |
| **Secrets Management** | All DB URIs, R2 keys, Google Service Account JSON/keys, and JWT secrets stored strictly in host environment variables; zero secrets in Git. |
| **HTTPS & Headers** | TLS 1.2+ enforced by Vercel and backend host; HSTS enabled in production. |
| **Logging & Privacy** | Redact `Authorization` headers, cookies, passwords, and raw IP addresses (hash IPs if needed for abuse prevention) from logs. |
| **Dependency Security** | Automated `pip-audit` / `npm audit` and Dependabot alerts in GitHub. |

---

## 3. Practical Threat Assessment

| Threat | Likelihood | Impact | Mitigation |
| :--- | :---: | :---: | :--- |
| **Credential Stuffing / Brute Force (Phase 3)** | Medium | High | Rate limiting, Argon2id, generic error messages. |
| **Admin Account Compromise (Phase 2)** | Low | Critical | Strong passwords, short token lifetimes, audit logging, least-privilege roles. |
| **Cloudflare R2 / Drive Credential Leak** | Low | Critical | Server-only env vars, IAM least privilege (bucket-scoped R2 token), presigned URLs. |
| **NoSQL Regex DoS (ReDoS) on Search** | Medium | Medium | Escape regex characters, cap query length at 100 chars, use MongoDB text indexes. |
| **Malicious File Upload via Admin CMS** | Low | High | Magic-byte `%PDF-` verification, size limits, non-executable `Content-Disposition`. |
