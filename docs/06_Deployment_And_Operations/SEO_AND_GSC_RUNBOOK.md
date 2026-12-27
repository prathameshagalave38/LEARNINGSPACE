# SEO, Google Search Console & Indexing Runbook

This runbook documents the technical SEO configuration of **Learning Space** and the manual steps required in Google Search Console (GSC) after deploying to production.

## 1. Technical Indexing Rules

- **Indexable Public Pages:** `/`, `/about`, `/contact`, `/faq`, `/privacy-policy`, `/terms-and-conditions`, `/cookie-policy`, `/disclaimer`, `/copyright-policy`.
- **Non-Indexable Pages:** Unknown/404 routes render `<meta name="robots" content="noindex, nofollow" />` (`SeoHead.tsx`). Future `/admin/*`, `/login`, `/signup`, and `/api/*` routes must be excluded from `sitemap.xml` and marked `noindex`.
- **Build-Time Prerendered Metadata:** `scripts/prerender-meta.mjs` runs after `vite build` to emit route-specific static HTML files (`dist/<route>/index.html` and `dist/404.html`) with exact `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:*`, `twitter:*`, and JSON-LD structured data so crawlers and social scrapers receive accurate metadata on the initial HTTP response.
- **Analytics Consent Gate:** No analytics scripts are active. Future Google Analytics (GA4) must only initialize when `canLoadOptionalAnalytics()` (`src/utils/cookieConsent.ts`) returns `true`.

## 2. Manual Google Search Console Setup Checklist

1. **Confirm Production Domain:** Verify whether `https://learningspace.in` is the final domain. If using another domain, set `VITE_SITE_URL`, update `public/robots.txt`, update `public/sitemap.xml`, and rebuild.
2. **Verify Domain Ownership in GSC:** Open [Google Search Console](https://search.google.com/search-console), add a **Domain** property, and add the DNS `TXT` record in Cloudflare/registrar DNS.
3. **Configure Canonical Redirects:** Ensure `www` redirects (`301`) to apex (or vice versa) and HTTP redirects (`301`) to HTTPS.
4. **Submit Sitemap:** In GSC -> **Sitemaps**, submit `https://<your-domain>/sitemap.xml` and confirm status shows `Success` with 9 discovered URLs.
5. **Inspect Key URLs:** Use GSC **URL Inspection** on `/`, `/about`, `/faq`, and `/privacy-policy` -> click **Test Live URL** -> **View Tested Page (Screenshot & HTML)** to confirm rendered content and structured data.
6. **Validate Structured Data:** Run [Google Rich Results Test](https://search.google.com/test/rich-results) on the deployed URLs to verify `Organization`, `WebSite`, `WebPage`, and `BreadcrumbList` JSON-LD.

## 3. Ongoing Monitoring Plan

- **GSC Coverage & Indexing Alerts:** Enable GSC email notifications for `404` / `5xx` / crawl errors.
- **Pre-Deploy Link & Asset Check:** Run `node scripts/verify-site.mjs` in `frontend/` after every `npm run build` to validate `sitemap.xml`, `robots.txt`, `og-image.png`, and JSON-LD across all 9 prerendered routes.
