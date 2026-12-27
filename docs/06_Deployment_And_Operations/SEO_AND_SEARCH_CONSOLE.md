# Google Search Console & Technical SEO Setup Guide — Learning Space

| Field | Value |
| :--- | :--- |
| **Document Name** | Google Search Console & SEO Setup |
| **Project Name** | Learning Space |
| **Document ID** | DOC-OPS-008 |
| **Version** | 1.0.0 |
| **Status** | Ready for Domain Provisioning (Not Yet Verified) |
| **Last Updated** | 2026-12-27 |

> **Important:** Google Search Console is **not** yet configured because a live custom production domain has not been deployed. Follow these steps after deploying to production.

---

## 1. Domain Property & DNS Verification
1. Open [Google Search Console](https://search.google.com/search-console) and add a **Domain** property (e.g., `learningspace.in`).
2. Copy the provided **DNS TXT** verification record and add it in your domain registrar's DNS settings.
3. Click **Verify** once DNS propagation completes.

## 2. Sitemap Submission
1. Confirm `https://<your-domain>/sitemap.xml` and `https://<your-domain>/robots.txt` return HTTP `200 OK`.
2. In Search Console, go to **Indexing → Sitemaps**, enter `sitemap.xml`, and click **Submit**.

## 3. URL Inspection & Crawlability Check (React + Vite)
1. Use **URL Inspection → Test Live URL** on `/`, `/about`, `/faq`, `/privacy-policy`, and `/disclaimer`.
2. Inspect the rendered HTML in Search Console to verify that Googlebot sees the page headings, `<title>`, `<meta name="description">`, `<link rel="canonical">`, and JSON-LD structured data.
3. **Important SPA Note:** Because the current build is a client-rendered Vite SPA with a Vercel catch-all rewrite (`vercel.json`), unknown URLs serve `index.html` with `NotFoundPage` (`<meta name="robots" content="noindex, nofollow">`). Before scaling to hundreds of public subject pages in Phase 1, adopt **build-time prerendering/SSG** (e.g., `vite-react-ssg` or `vike`) so every public route serves full static HTML and missing URLs return a true HTTP `404`.

## 4. Core Web Vitals & Monitoring
- Monitor **Core Web Vitals** (LCP, INP, CLS) and **Page Indexing** reports weekly in Search Console after launch.
- Validate JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`) using Google's **Rich Results Test**.
