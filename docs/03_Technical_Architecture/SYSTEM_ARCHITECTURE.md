# System Architecture — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | System Architecture |
| **Project Name** | Learning Space |
| **Document ID** | DOC-ARC-003 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [TRD.md](TRD.md), [DATABASE_DESIGN.md](DATABASE_DESIGN.md), [API_DOCUMENTATION.md](API_DOCUMENTATION.md), [FILE_STORAGE_STRATEGY.md](../04_Content_Management/FILE_STORAGE_STRATEGY.md) |

---

## 1. Architecture Style & Overview

Learning Space uses a **decoupled, three-tier client-server architecture** with a **staged hybrid cloud storage layer**:

- **Confirmed Decisions:** React + Vite + Tailwind CSS frontend; Python + FastAPI backend; MongoDB Atlas database; Google Drive (MSBTE PDFs) + Cloudflare R2 (self-created notes); Vercel frontend hosting.
- **Proposed Architecture:** Prerendered/SSG public routes on Vercel, stateless REST API on FastAPI, Motor async MongoDB driver, SigV4 presigned URLs for R2, and mediated access for Google Drive.

---

## 2. High-Level System Architecture

```mermaid
flowchart TB
    User["Student / Guest / Admin Browser"] -->|HTTPS| Vercel["Vercel CDN (React + Vite + Tailwind)"]
    User -->|HTTPS REST /api/v1| API["FastAPI Backend (ASGI)"]
    API -->|Motor Async| Mongo["MongoDB Atlas (Metadata, Taxonomy, Users)"]
    API -->|AWS SigV4 Presigned URL| R2["Cloudflare R2 (Self-Created Notes)"]
    API -->|Drive API v3 / Link Mediation| GDrive["Google Drive (MSBTE PDFs)"]
    User -.->|Direct Presigned Download| R2
    User -.->|Mediated View / Download| GDrive
```

---

## 3. Component Interaction

```mermaid
flowchart LR
    Router["FastAPI Routers"] --> AuthMW["Auth & RBAC Middleware"]
    AuthMW --> RateLimit["Rate Limiter"]
    RateLimit --> Services["Domain Services (Catalog, Search, Storage, Report)"]
    Services --> Repo["MongoDB Repositories (Motor)"]
    Services --> R2Client["R2 S3 Client (boto3)"]
    Services --> DriveClient["Google Drive Client (Service Account)"]
```

---

## 4. Educational Resource Retrieval Flow

```mermaid
sequenceDiagram
    actor Student
    participant UI as React Frontend
    participant API as FastAPI Backend
    participant DB as MongoDB Atlas
    participant R2 as Cloudflare R2
    participant GD as Google Drive

    Student->>UI: Clicks "View / Download PDF"
    UI->>API: GET /api/v1/resources/{id}/access
    API->>DB: Fetch resource metadata (storage_provider, storage_ref, status)
    alt Resource is Cloudflare R2
        API->>R2: Generate SigV4 Presigned URL (10 min expiry)
        API-->>UI: 200 OK { access_url, expires_in }
        UI->>R2: Fetch PDF directly via presigned URL
    else Resource is Google Drive
        API->>GD: Verify/Resolve Drive access URL (or proxy stream)
        API-->>UI: 200 OK { access_url, provider: "gdrive" }
        UI->>GD: Open/Download PDF
    end
```

---

## 5. File Storage Architecture

```mermaid
flowchart TD
    Upload["Admin Upload / Link Request (Phase 2)"] --> Check{"Resource Ownership"}
    Check -->|Self-Created Notes| Validate["Validate PDF Magic Bytes & Size"]
    Validate --> R2Put["Upload to Cloudflare R2 Private Bucket"]
    R2Put --> SaveR2["Save object_key in MongoDB"]
    Check -->|Collected MSBTE PDFs| DriveLink["Verify Google Drive File ID via Service Account"]
    DriveLink --> SaveGD["Save file_id in MongoDB"]
```

---

## 6. Authentication Flow (Phase 3 — Proposed)

```mermaid
sequenceDiagram
    actor User
    participant UI as React Frontend
    participant API as FastAPI Auth
    participant DB as MongoDB Atlas

    User->>UI: Submit Email & Password
    UI->>API: POST /api/v1/auth/login
    API->>DB: Lookup user & verify Argon2id hash
    alt Valid & Verified
        API-->>UI: 200 OK (Access JWT in body + Refresh Token in HttpOnly Cookie)
    else Invalid / Unverified
        API-->>UI: 401 Unauthorized (Generic error)
    end
```

---

## 7. Deployment Architecture

```mermaid
flowchart LR
    GitHub["GitHub Repository"] -->|Push to main| VercelBuild["Vercel CI/CD (Vite Build + Prerender)"]
    GitHub -->|Push to main| BackendCI["GitHub Actions / Provider CI"]
    VercelBuild --> VercelCDN["Vercel Edge Network"]
    BackendCI --> CloudHost["Backend Host (Cloud Run / Render / Railway)"]
    CloudHost --> Atlas["MongoDB Atlas M0"]
    CloudHost --> R2["Cloudflare R2"]
    CloudHost --> Drive["Google Drive API"]
```

---

## 8. Scalability & Error Handling Considerations

- **Stateless Backend:** FastAPI holds no local session files, enabling horizontal scaling.
- **Graceful Degradation:** Upstream timeouts (Drive/R2) are caught via `httpx`/`botocore` exception handlers and mapped to structured `502`/`503` responses without crashing the worker.
- **Database Headroom:** MongoDB Atlas M0 (512 MB, 100 ops/sec) is protected via pagination, projection, and HTTP cache headers on public catalog endpoints.
