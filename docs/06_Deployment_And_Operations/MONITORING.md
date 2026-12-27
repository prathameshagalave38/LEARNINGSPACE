# Monitoring Strategy — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Monitoring Strategy |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OPS-004 |
| **Version** | 1.0.0 |
| **Status** | Proposed |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [LOGGING.md](LOGGING.md), [NFR.md](../02_Requirements/NFR.md), [MAINTENANCE.md](MAINTENANCE.md) |

---

## 1. Key Signals to Monitor

1. **Application Uptime:** External HTTP ping to `GET /api/v1/health` and frontend homepage every 5 minutes (e.g., UptimeRobot or Better Stack free tier).
2. **Backend Errors & Exceptions:** Sentry (free developer tier) capturing unhandled 500s, Drive API errors, and R2 `botocore` failures.
3. **API Response Times:** Track p50/p95 latency via backend host metrics (Cloud Run / Render metrics) and structured request-duration logs.
4. **Database Health (Atlas M0):** Monitor Atlas dashboard for storage usage approaching 512 MB, connection count approaching 500, and ops/sec throttling (100 ops/sec). Also ensures M0 never hits the 30-day zero-connection pause.
5. **Broken Resource Links:** Weekly automated check of Drive `file_id`s + review of `resource_reports` queue.

## 2. Alerting Rules (Proposed)

- **Critical:** `/api/v1/health` down > 5 minutes → Email/Telegram/Slack alert to maintainer.
- **Warning:** Atlas storage > 80% (410 MB) or error rate > 2% over 15 minutes.
