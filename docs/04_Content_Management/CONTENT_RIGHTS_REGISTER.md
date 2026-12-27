# Content Ownership & Source Verification Register

This register defines the mandatory pre-publication review process for every study resource (PDF, note, question paper, model answer, manual, or Google Drive link) before it can be listed on **Learning Space**.

## 1. Seven-Status Review Classification

| Status | Meaning | Public Listing Allowed? | Storage Target |
|---|---|---|---|
| `Original Learning Space Content` | Authored directly by or for Learning Space | **Yes** | Cloudflare R2 |
| `Officially Sourced Material` | Sourced from official portal where reproduction terms permit accurate, non-misleading, attributed reuse and no third-party copyright applies | **Yes** (after check) | Google Drive / R2 |
| `Third-Party Material` | Authored by external educator, college, or publisher (pending permission check) | **No** (until `Permission Verified`) | Private Review |
| `Permission Verified` | Written permission or compatible open license (e.g., CC BY) verified and archived | **Yes** | Google Drive / R2 |
| `Permission Unverified` | Source or redistribution rights unclear | **No** | Private Review |
| `Restricted / Do Not Publish` | Commercial textbooks, paid guides, or copyrighted materials without permission | **No** | Never Stored/Linked |
| `Removal Requested` | Active copyright complaint or takedown notice received | **No** (immediately restricted) | Quarantine / Removed |

## 2. Technical Enforcement

In `frontend/src/config/contentRights.ts`, `isPublishableResource(status)` and `filterPublishableResources(items)` enforce that only `Original Learning Space Content`, `Officially Sourced Material`, and `Permission Verified` items can be rendered in public resource lists.

## 3. Verification Log Template (For Phase 1 Catalog)

| Resource ID | Title | Subject Code | Source URL / Origin | Rights Owner | License / Permission Evidence | Status | Verified By | Date |
|---|---|---|---|---|---|---|---|---|
| `SAMPLE-001` | Database Management System – Winter Question Paper (Sample Preview) | `313302` | Illustrative landing preview | Learning Space UI Sample | Non-downloadable preview metadata only | `Original Learning Space Content` | Frontend Audit | 2026-12-27 |
