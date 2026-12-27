# Authorization and Roles (RBAC) — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Authorization and Roles |
| **Project Name** | Learning Space |
| **Document ID** | DOC-ARC-007 |
| **Version** | 1.0.0 |
| **Status** | Proposed (Pending Owner Approval) |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [AUTHENTICATION.md](AUTHENTICATION.md), [SECURITY.md](SECURITY.md), [API_DOCUMENTATION.md](API_DOCUMENTATION.md) |

---

## 1. Role Definitions

| Role | Phase | Description |
| :--- | :--- | :--- |
| `guest` | Phase 1 | Unauthenticated visitor browsing public educational resources. |
| `student` | Phase 3–4 | Verified student account with bookmarks, history, and profile preferences. |
| `content_manager` | Phase 2 | Staff role authorized to upload notes to R2, link Drive PDFs, edit resource metadata, and resolve reports. |
| `admin` | Phase 2 | Full system access: manage branches/schemes, manage user roles, view audit logs, and perform all content operations. |
| `contributor` | Phase 6 (Future) | Verified teacher/contributor who can submit draft notes for review (not active in Phase 1–3). |

---

## 2. Role-Permission Matrix

| Capability / Resource | `guest` | `student` | `content_manager` | `admin` |
| :--- | :---: | :---: | :---: | :---: |
| Browse Branches / Schemes / Subjects / Resources | ✅ | ✅ | ✅ | ✅ |
| Search Catalog & Access Public PDFs | ✅ | ✅ | ✅ | ✅ |
| Submit Broken-Link / Missing-Paper Report | ✅ | ✅ | ✅ | ✅ |
| Manage Own Bookmarks & Profile (Phase 4) | ❌ | ✅ | ✅ | ✅ |
| Upload Notes to R2 / Link Drive PDFs (Phase 2) | ❌ | ❌ | ✅ | ✅ |
| Edit / Verify / Archive Resources (Phase 2) | ❌ | ❌ | ✅ | ✅ |
| Review & Resolve User Reports (Phase 2) | ❌ | ❌ | ✅ | ✅ |
| Create / Disable Branches & Schemes (Phase 2) | ❌ | ❌ | ❌ | ✅ |
| Manage Users & Assign Roles (Phase 3) | ❌ | ❌ | ❌ | ✅ |
| View System Audit Logs (Phase 2) | ❌ | ❌ | ❌ | ✅ |

---

## 3. Enforcement Architecture

1. **Backend-First Enforcement:** Every protected FastAPI route must declare a dependency such as `Depends(require_roles(["admin", "content_manager"]))`. Hiding buttons in the React UI is strictly cosmetic and never relied upon for security.
2. **Object-Level Authorization:** In Phase 4, student endpoints (`/bookmarks`, `/profile`) must filter strictly by `current_user.id` extracted from the verified server-side token, preventing IDOR (Insecure Direct Object Reference).
3. **Audit Trail:** All mutations performed by `content_manager` or `admin` roles write an immutable entry to `audit_logs`.
