# Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Project Root README |
| **Project Name** | Learning Space |
| **Document ID** | DOC-ROOT-001 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [PROJECT_CHARTER.md](docs/01_Project_Overview/PROJECT_CHARTER.md), [PRD.md](docs/01_Project_Overview/PRD.md), [SYSTEM_ARCHITECTURE.md](docs/03_Technical_Architecture/SYSTEM_ARCHITECTURE.md), [AI_DEVELOPMENT_RULES.md](docs/07_Project_Management/AI_DEVELOPMENT_RULES.md) |

---

## 1. Project Introduction

**Learning Space** is a centralized, web-based educational resource platform designed primarily for diploma engineering students following the Maharashtra State Board of Technical Education (MSBTE) curriculum in Maharashtra, India.

The platform organizes academic materials into a structured, searchable hierarchy—**Education Program → Engineering Branch → Academic Year (where applicable) → Scheme → Semester → Subject → Resource Category → Resource File**—so students can locate verified study materials quickly across mobile, tablet, and desktop devices.

---

## 2. Problem Being Solved

Diploma students frequently face fragmented and unreliable access to study materials scattered across messaging groups, personal Google Drive folders, and unorganized websites:

- Difficulty locating previous year question papers and official model answer papers.
- Confusion between **K-Scheme** (NEP 2020-aligned) and **I-Scheme** (pre-NEP 2020) curricula and subject codes.
- Unorganized subject-wise notes and practical manuals.
- Poor mobile accessibility and broken or expired download links.

Learning Space addresses these issues by providing a single, structured, configuration-driven repository with verified metadata and reliable hybrid file delivery.

---

## 3. Key Capabilities (Planned)

- **Structured Resource Discovery:** Browse and filter materials by Branch, Scheme, Semester, Subject, and Resource Category.
- **Hybrid File Delivery:** Serve MSBTE PDFs (question papers, model answers, syllabi) via Google Drive and platform-owned/self-created notes via Cloudflare R2.
- **Search & Filtering:** Fast keyword and metadata-based search across subjects, subject codes, and examination sessions (Winter/Summer).
- **SEO & Discoverability:** Search-friendly URLs, metadata, sitemaps, and prerendering/SSR strategy for public educational pages.
- **Content Administration (Phase 2):** Role-based administrative workflows for uploading, categorizing, and validating resources.
- **User Accounts & Personalization (Phase 3–4):** Secure authentication, bookmarks, and recently viewed resources.

---

## 4. Preferred Technology Stack

> **Note:** The stack below reflects the confirmed initial technical direction. Backend hosting and certain authentication/SEO implementation details remain pending final approval (see [ASSUMPTIONS_AND_CONSTRAINTS.md](docs/01_Project_Overview/ASSUMPTIONS_AND_CONSTRAINTS.md) and [OPEN_QUESTIONS.md](docs/01_Project_Overview/OPEN_QUESTIONS.md)).

| Layer | Technology | Status |
| :--- | :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS | Preferred Direction (SEO strategy under evaluation) |
| **Backend** | Python, FastAPI | Preferred Direction |
| **Database** | MongoDB Atlas | Preferred Direction |
| **File Storage (MSBTE PDFs)** | Google Drive | Confirmed Decision |
| **File Storage (Self-Created Notes)** | Cloudflare R2 | Confirmed Decision |
| **Frontend Hosting** | Vercel | Preferred Direction |
| **Backend Hosting** | Render / Railway / Fly.io / Google Cloud Run | Pending Owner Approval (See [TECHNOLOGY_EVALUATION.md](docs/03_Technical_Architecture/TECHNOLOGY_EVALUATION.md)) |
| **Version Control** | Git & GitHub | Confirmed Decision |

---

## 5. High-Level Architecture Overview

Learning Space follows a decoupled client-server architecture:

1. **Client (React + Vite + Tailwind CSS)** hosted on Vercel serves the public resource catalog and authenticated student/admin interfaces.
2. **API Server (Python + FastAPI)** handles business logic, curriculum taxonomy, search, authentication, authorization, and mediated file access/presigned URL generation.
3. **Database (MongoDB Atlas)** stores structured academic taxonomy (branches, schemes, semesters, subjects), resource metadata, user accounts, and audit logs.
4. **Hybrid File Storage:**
   - **Google Drive** stores collected MSBTE PDFs (~1,418 files / ~225.70 MB initial planning estimate).
   - **Cloudflare R2** stores self-created notes and platform-managed files.

For full architectural diagrams and data flows, see [SYSTEM_ARCHITECTURE.md](docs/03_Technical_Architecture/SYSTEM_ARCHITECTURE.md).

---

## 6. Project Status

- **Current Phase:** Phase 0 — Project Analysis, Research, Planning, and Documentation.
- **Application Code:** None. No frontend, backend, or database implementation has started.
- **UI/UX Design:** Not finalized. Visual design, color palettes, typography, and wireframes are explicitly excluded from Phase 0 documentation.

---

## 7. Documentation Index

### 01. Project Overview
- [PROJECT_CHARTER.md](docs/01_Project_Overview/PROJECT_CHARTER.md) — Vision, stakeholders, objectives, milestones, and governance.
- [PRD.md](docs/01_Project_Overview/PRD.md) — Product vision, MVP definition, features, and release phases.
- [BRD.md](docs/01_Project_Overview/BRD.md) — Business objectives, operating model, costs, and monetization considerations.
- [PROJECT_SCOPE.md](docs/01_Project_Overview/PROJECT_SCOPE.md) — In-scope, out-of-scope, boundaries, and change control.
- [ROADMAP.md](docs/01_Project_Overview/ROADMAP.md) — Phased delivery roadmap from Phase 0 to Phase 6.
- [ASSUMPTIONS_AND_CONSTRAINTS.md](docs/01_Project_Overview/ASSUMPTIONS_AND_CONSTRAINTS.md) — Confirmed decisions, estimates, assumptions, and constraints.
- [OPEN_QUESTIONS.md](docs/01_Project_Overview/OPEN_QUESTIONS.md) — Unresolved decisions requiring Project Owner approval.

### 02. Requirements
- [FRD.md](docs/02_Requirements/FRD.md) — Detailed functional requirements by module.
- [SRS.md](docs/02_Requirements/SRS.md) — Software Requirements Specification (ISO/IEC/IEEE 29148 aligned).
- [NFR.md](docs/02_Requirements/NFR.md) — Measurable non-functional requirements.
- [USER_STORIES.md](docs/02_Requirements/USER_STORIES.md) — Role-based user stories.
- [ACCEPTANCE_CRITERIA.md](docs/02_Requirements/ACCEPTANCE_CRITERIA.md) — Testable Given-When-Then acceptance criteria.
- [REQUIREMENTS_TRACEABILITY.md](docs/02_Requirements/REQUIREMENTS_TRACEABILITY.md) — End-to-end traceability matrix.

### 03. Technical Architecture
- [TRD.md](docs/03_Technical_Architecture/TRD.md) — Technical requirements and component responsibilities.
- [SYSTEM_ARCHITECTURE.md](docs/03_Technical_Architecture/SYSTEM_ARCHITECTURE.md) — System design and Mermaid architecture diagrams.
- [DATABASE_DESIGN.md](docs/03_Technical_Architecture/DATABASE_DESIGN.md) — MongoDB collections, schemas, indexes, and validation.
- [API_DOCUMENTATION.md](docs/03_Technical_Architecture/API_DOCUMENTATION.md) — Proposed REST API specification.
- [AUTHENTICATION.md](docs/03_Technical_Architecture/AUTHENTICATION.md) — Auth flows, JWT vs session evaluation, and token lifecycle.
- [AUTHORIZATION_AND_ROLES.md](docs/03_Technical_Architecture/AUTHORIZATION_AND_ROLES.md) — RBAC model and permission matrix.
- [SECURITY.md](docs/03_Technical_Architecture/SECURITY.md) — OWASP-aligned security controls and threat assessment.
- [INTEGRATIONS.md](docs/03_Technical_Architecture/INTEGRATIONS.md) — External service integrations and failure handling.
- [TECHNOLOGY_EVALUATION.md](docs/03_Technical_Architecture/TECHNOLOGY_EVALUATION.md) — Comparative evaluation of stack and hosting options.

### 04. Content Management
- [CONTENT_STRUCTURE.md](docs/04_Content_Management/CONTENT_STRUCTURE.md) — Academic hierarchy and scheme differences.
- [SUBJECT_TAXONOMY.md](docs/04_Content_Management/SUBJECT_TAXONOMY.md) — Configuration-driven branches, schemes, semesters, and subjects.
- [FILE_STORAGE_STRATEGY.md](docs/04_Content_Management/FILE_STORAGE_STRATEGY.md) — Staged hybrid Google Drive + Cloudflare R2 architecture.
- [CONTENT_UPLOAD_GUIDELINES.md](docs/04_Content_Management/CONTENT_UPLOAD_GUIDELINES.md) — Naming, categorization, and copyright review rules.
- [CONTENT_VALIDATION.md](docs/04_Content_Management/CONTENT_VALIDATION.md) — Verification and broken-link detection processes.
- [CONTENT_METADATA_SCHEMA.md](docs/04_Content_Management/CONTENT_METADATA_SCHEMA.md) — Canonical resource metadata schema.

### 05. Quality Assurance
- [TESTING_STRATEGY.md](docs/05_Quality_Assurance/TESTING_STRATEGY.md) — Testing pyramid, tools, and coverage approach.
- [TEST_PLAN.md](docs/05_Quality_Assurance/TEST_PLAN.md) — Scope, environments, entry/exit criteria.
- [TEST_CASES.md](docs/05_Quality_Assurance/TEST_CASES.md) — Initial test case catalog.
- [BUG_REPORT_TEMPLATE.md](docs/05_Quality_Assurance/BUG_REPORT_TEMPLATE.md) — Standardized defect reporting template.
- [QUALITY_STANDARDS.md](docs/05_Quality_Assurance/QUALITY_STANDARDS.md) — Code, API, security, and release standards.

### 06. Deployment and Operations
- [DEPLOYMENT.md](docs/06_Deployment_And_Operations/DEPLOYMENT.md) — Vercel, backend hosting, environments, and rollback.
- [ENVIRONMENT_VARIABLES.md](docs/06_Deployment_And_Operations/ENVIRONMENT_VARIABLES.md) — Required and optional configuration keys.
- [BACKUP_STRATEGY.md](docs/06_Deployment_And_Operations/BACKUP_STRATEGY.md) — MongoDB, Google Drive, and R2 backup procedures.
- [MONITORING.md](docs/06_Deployment_And_Operations/MONITORING.md) — Uptime, latency, error, and link-health monitoring.
- [LOGGING.md](docs/06_Deployment_And_Operations/LOGGING.md) — Structured logging, retention, and PII redaction.
- [MAINTENANCE.md](docs/06_Deployment_And_Operations/MAINTENANCE.md) — Routine dependency, database, and content maintenance.
- [DISASTER_RECOVERY.md](docs/06_Deployment_And_Operations/DISASTER_RECOVERY.md) — Failure scenarios, RTO/RPO targets, and recovery steps.

### 07. Project Management
- [TASK_BREAKDOWN.md](docs/07_Project_Management/TASK_BREAKDOWN.md) — Epics, modules, and task dependencies.
- [DEVELOPMENT_WORKFLOW.md](docs/07_Project_Management/DEVELOPMENT_WORKFLOW.md) — Git branching, commits, PRs, and release workflow.
- [AI_DEVELOPMENT_RULES.md](docs/07_Project_Management/AI_DEVELOPMENT_RULES.md) — Mandatory rules and checklists for AI coding agents.
- [DECISIONS_LOG.md](docs/07_Project_Management/DECISIONS_LOG.md) — Architecture Decision Records (ADRs).
- [CHANGELOG.md](docs/07_Project_Management/CHANGELOG.md) — Documentation and future release history.
- [KNOWN_ISSUES.md](docs/07_Project_Management/KNOWN_ISSUES.md) — Known limitations and open technical gaps.

### 08. Research
- [RESEARCH_REPORT.md](docs/08_Research/RESEARCH_REPORT.md) — Comprehensive technical, academic, SEO, and operational research.
- [TECHNICAL_REFERENCES.md](docs/08_Research/TECHNICAL_REFERENCES.md) — Centralized citation registry.
- [COMPETITOR_ANALYSIS.md](docs/08_Research/COMPETITOR_ANALYSIS.md) — Market landscape and differentiation analysis.
- [RISK_ASSESSMENT.md](docs/08_Research/RISK_ASSESSMENT.md) — Project risk register and mitigations.

---

## 8. Development Prerequisites & Setup

Application code does not yet exist. Before Phase 1 development begins, the following prerequisites must be satisfied:

1. Project Owner review and approval of [OPEN_QUESTIONS.md](docs/01_Project_Overview/OPEN_QUESTIONS.md).
2. Finalization of UI/UX design specifications (in a separate design phase).
3. Provisioning of GitHub repository, MongoDB Atlas cluster, Google Cloud service account (for Drive API), Cloudflare R2 bucket, and Vercel project.
4. Local tooling (once implementation begins): Node.js (LTS) for React/Vite, Python 3.11+ for FastAPI, and Git.

---

## 9. Repository Conventions

- All documentation resides under `docs/` organized by domain (`01_Project_Overview` through `08_Research`).
- All requirement IDs (`BR-xxx`, `PR-xxx`, `FR-xxx`, `NFR-xxx`, `SR-xxx`, `TC-xxx`, `RISK-xxx`, `ADR-xxx`) must remain globally unique and traceable.
- Future AI coding agents must read [AI_DEVELOPMENT_RULES.md](docs/07_Project_Management/AI_DEVELOPMENT_RULES.md) before writing any code.
#   L E A R N I N G S P A C E  
 