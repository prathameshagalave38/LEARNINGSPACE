# Authentication Architecture — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Authentication Architecture |
| **Project Name** | Learning Space |
| **Document ID** | DOC-ARC-006 |
| **Version** | 1.0.0 |
| **Status** | Proposed (Pending Owner Approval) |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [AUTHORIZATION_AND_ROLES.md](AUTHORIZATION_AND_ROLES.md), [SECURITY.md](SECURITY.md), [API_DOCUMENTATION.md](API_DOCUMENTATION.md) |

---

## 1. Scope & Phasing

- **Phase 1 (MVP):** Public resource browsing requires **no user authentication**.
- **Phase 2 (Admin CMS):** Admin/Content Manager authentication is required for protected `/api/v1/admin/*` routes.
- **Phase 3 (User Accounts):** Full student registration, email verification, login, logout, and password reset.

---

## 2. JWT vs. Server-Side Sessions Comparison

| Criterion | Stateless JWT Only | Server-Side Session (MongoDB) | Hybrid: Short-Lived JWT + HttpOnly Refresh Token (Recommended) |
| :--- | :--- | :--- | :--- |
| **Revocation** | Difficult before expiry | Immediate | Immediate (via refresh token revocation list/DB record) |
| **DB Load per Request** | Zero | 1 DB lookup per request | Zero for short-lived access token (15m); DB check only on refresh |
| **XSS / CSRF Risk** | High if stored in `localStorage` | Low with `HttpOnly; SameSite` cookie | Low: Access token in memory, Refresh token in `HttpOnly; Secure; SameSite=Lax` cookie |
| **Recommendation** | Not recommended alone | Viable if DB load is low | **Recommended** (Pending Owner Approval) |

---

## 3. Core Flows (Phase 3)

### 3.1 Registration & Email Verification
1. Validate name, email (normalized lowercase), and password strength (min 8–12 chars, breach/common-password check).
2. Hash password using **Argon2id** (`argon2-cffi` or `pwdlib`).
3. Create user with `is_verified = false`, `status = "active"`, `role = "student"`.
4. Generate a cryptographically random verification token (stored hashed in DB, 24-hour expiry) and send via transactional email.
5. **Email Delivery Failure Handling:** If the email provider returns an error, log the failure with `request_id` and allow the user to trigger a rate-limited "Resend Verification Email" request.

### 3.2 Login & Token Lifecycle
- Verify email exists, `is_verified == true`, `status == "active"`, and password hash matches.
- Return generic `401 Invalid email or password` on failure (no user enumeration).
- Issue **Access JWT** (15-minute expiry, signed with HS256/EdDSA) and **Refresh Token** (7-day expiry, stored hashed in DB, delivered via `HttpOnly; Secure; SameSite=Lax` cookie).

### 3.3 Logout & Session Invalidation
- `POST /api/v1/auth/logout` revokes the refresh token record in MongoDB and clears the refresh cookie.
- Password reset or account suspension revokes **all** active refresh tokens for that user.

### 3.4 Forgot & Reset Password
- Always return `200 OK` ("If an account exists, a reset link has been sent") to prevent email enumeration.
- Reset tokens expire in **15–30 minutes**, are single-use, and are stored hashed in MongoDB.

---

## 4. Rate Limiting

- Login, Register, Forgot Password, and Resend Verification endpoints must enforce strict rate limits (e.g., **5–10 requests/minute per IP**) returning `429 Too Many Requests`.
