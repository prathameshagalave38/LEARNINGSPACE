# Maintenance Plan — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Maintenance Plan |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OPS-006 |
| **Version** | 1.0.0 |
| **Status** | Draft |
| **Created Date** | 2026-12-26 |
| **Last Updated** | 2026-12-26 |
| **Owner** | Project Owner (Pending Assignment) |
| **Related Documents** | [BACKUP_STRATEGY.md](BACKUP_STRATEGY.md), [MONITORING.md](MONITORING.md), [CONTENT_VALIDATION.md](../04_Content_Management/CONTENT_VALIDATION.md) |

---

## 1. Routine Maintenance Schedule

| Frequency | Task | Owner |
| :--- | :--- | :--- |
| **Weekly** | Review `resource_reports` (broken links / missing papers) and run automated Drive link-health check. | Content Manager / Admin |
| **Bi-Weekly** | Review Dependabot / `pip-audit` / `npm audit` security advisories and apply patch updates. | Developer |
| **Monthly** | Check MongoDB Atlas M0 storage (<512 MB) and R2 usage (<10 GB); review Google Search Console for Soft 404s or crawl errors. | Admin / Developer |
| **Per Exam Cycle (Nov/Dec & Apr/May)** | Update catalog with new MSBTE Winter/Summer question papers, model answers, and syllabus revisions. | Content Manager |
| **Quarterly** | Test MongoDB backup restore procedure and rotate non-breaking API keys if required. | Admin / Developer |
