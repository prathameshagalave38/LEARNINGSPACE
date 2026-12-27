# Environment Variables — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Environment Variables |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OPS-002 |
| **Version** | 1.0.0 |
| **Status** | Proposed (No secrets included) |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [DEPLOYMENT.md](DEPLOYMENT.md), [SECURITY.md](../03_Technical_Architecture/SECURITY.md), [INTEGRATIONS.md](../03_Technical_Architecture/INTEGRATIONS.md) |

> **Security Rule:** Never commit `.env` files or real credentials to Git. Store only `.env.example` with placeholder values.

---

## 1. Backend Environment Variables (FastAPI)

| Variable Name | Required? | Purpose |
| :--- | :---: | :--- |
| `APP_ENV` | Yes | `development`, `staging`, or `production` |
| `ALLOWED_ORIGINS` | Yes | Comma-separated CORS origins (e.g., `https://learningspace.in`) |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string (`mongodb+srv://...`) |
| `MONGODB_DB_NAME` | Yes | Target database name (e.g., `learning_space_prod`) |
| `R2_ACCOUNT_ID` | Yes | Cloudflare Account ID for R2 endpoint |
| `R2_ACCESS_KEY_ID` | Yes | R2 S3-compatible Access Key ID |
| `R2_SECRET_ACCESS_KEY` | Yes | R2 S3-compatible Secret Access Key |
| `R2_BUCKET_NAME` | Yes | Private R2 bucket name |
| `R2_PRESIGNED_TTL_SECONDS` | No | Default `600` (10 minutes) |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | Yes | Base64-encoded or JSON string of Google Drive Service Account key |
| `GOOGLE_DRIVE_ROOT_FOLDER_ID` | No | Root Drive folder ID for health checks / seeding |
| `JWT_SECRET_KEY` | Phase 2/3 | High-entropy random secret (≥256-bit) for signing JWTs |
| `JWT_ACCESS_EXPIRES_MINUTES` | Phase 2/3 | Default `15` |
| `REFRESH_TOKEN_EXPIRES_DAYS` | Phase 2/3 | Default `7` |
| `EMAIL_PROVIDER_API_KEY` | Phase 3 | Transactional email API key (e.g., Resend/Brevo) |
| `EMAIL_FROM_ADDRESS` | Phase 3 | Verified sender email address |
| `SENTRY_DSN` | No | Optional Sentry error-tracking DSN |

---

## 2. Frontend Environment Variables (React + Vite)

*(Note: `VITE_*` variables are embedded in public client bundles—never put secrets here.)*

| Variable Name | Required? | Purpose |
| :--- | :---: | :--- |
| `VITE_API_BASE_URL` | Yes | Public FastAPI base URL (e.g., `https://api.learningspace.in/api/v1`) |
| `VITE_SITE_URL` | Yes | Canonical frontend URL for sitemap & meta tags |
| `VITE_GA_MEASUREMENT_ID` | No | Optional Google Analytics ID |
