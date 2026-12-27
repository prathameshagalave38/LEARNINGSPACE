# Logging Standards — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Logging Standards |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OPS-005 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [MONITORING.md](MONITORING.md), [SECURITY.md](../03_Technical_Architecture/SECURITY.md), [DATABASE_DESIGN.md](../03_Technical_Architecture/DATABASE_DESIGN.md) |

---

## 1. Log Categories & Format

All backend logs must be emitted as **structured JSON** to `stdout` so any cloud host (Cloud Run, Render, Railway) can ingest and filter them:
- **Application / API Logs:** `timestamp`, `level`, `request_id`, `method`, `path`, `status_code`, `duration_ms`.
- **Error Logs:** `error_code`, `exception_type`, `message`, `request_id` (stack traces only in non-production or Sentry).
- **Security Logs:** Failed login attempts, rate-limit (`429`) triggers, `401`/`403` denials, password reset requests.
- **Admin Activity Logs:** Stored persistently in MongoDB `audit_logs` (`actor_id`, `action`, `target_collection`, `target_id`, `timestamp`).

## 2. Sensitive Information Redaction (Mandatory)

Logs must **never** contain:
- Passwords, password hashes, JWTs, refresh tokens, or password-reset tokens.
- `MONGODB_URI`, `R2_SECRET_ACCESS_KEY`, or Google Service Account private keys.
- Presigned R2 URLs (which contain SigV4 signatures).
- Raw user email addresses in public debug logs where user IDs suffice.

## 3. Retention

- Host stdout logs: Per hosting provider retention (typically 7–30 days on free/standard tiers).
- MongoDB `audit_logs`: Retain minimum 90 days (or archive/TTL if M0 storage requires).
