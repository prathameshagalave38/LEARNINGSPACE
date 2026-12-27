import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const DIST_DIR = path.resolve('dist')
const EXPECTED_ROUTES = [
  '/',
  '/about',
  '/contact',
  '/faq',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cookie-policy',
  '/disclaimer',
  '/copyright-policy',
]

// 1. Verify robots.txt, sitemap.xml, og-image.png, and WebP assets
assert.ok(fs.existsSync(path.join(DIST_DIR, 'robots.txt')), 'dist/robots.txt missing')
assert.ok(fs.existsSync(path.join(DIST_DIR, 'sitemap.xml')), 'dist/sitemap.xml missing')
assert.ok(fs.existsSync(path.join(DIST_DIR, 'og-image.png')), 'dist/og-image.png missing')

const sitemap = fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf8')
const robots = fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8')
assert.match(robots, /Sitemap:\s*https:\/\/.*\/sitemap\.xml/i, 'robots.txt missing Sitemap')

const webpAssets = fs
  .readdirSync(path.join(DIST_DIR, 'assets'))
  .filter((name) => name.endsWith('.webp'))
assert.ok(webpAssets.length >= 5, `Expected >=5 WebP assets, found ${webpAssets.length}`)

// 2. Verify prerendered HTML metadata & JSON-LD for every public route
const seenTitles = new Set()
const seenDescriptions = new Set()

for (const route of EXPECTED_ROUTES) {
  const htmlPath =
    route === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.join(DIST_DIR, route.slice(1), 'index.html')
  assert.ok(fs.existsSync(htmlPath), `Prerendered HTML missing for ${route}`)

  const html = fs.readFileSync(htmlPath, 'utf8')
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i)
  const descMatch = html.match(/<meta name="description" content="([^"]+)"/i)
  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/i)
  const ogImageMatch = html.match(/<meta property="og:image" content="([^"]+)"/i)
  const jsonLdMatch = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i)

  assert.ok(titleMatch, `Missing <title> on ${route}`)
  assert.ok(descMatch, `Missing meta description on ${route}`)
  assert.ok(canonicalMatch, `Missing canonical link on ${route}`)
  assert.ok(ogImageMatch, `Missing og:image on ${route}`)
  assert.ok(jsonLdMatch, `Missing JSON-LD on ${route}`)

  const title = titleMatch[1].trim()
  const desc = descMatch[1].trim()
  assert.ok(!seenTitles.has(title), `Duplicate title on ${route}: ${title}`)
  assert.ok(!seenDescriptions.has(desc), `Duplicate description on ${route}`)
  seenTitles.add(title)
  seenDescriptions.add(desc)

  assert.ok(
    sitemap.includes(`<loc>${canonicalMatch[1]}</loc>`),
    `Sitemap missing canonical URL ${canonicalMatch[1]}`,
  )

  const schemas = JSON.parse(jsonLdMatch[1])
  assert.ok(Array.isArray(schemas), `JSON-LD must be an array on ${route}`)
  const types = schemas.map((s) => s['@type'])
  assert.ok(types.includes('Organization'), `Missing Organization schema on ${route}`)
  assert.ok(types.includes('WebSite'), `Missing WebSite schema on ${route}`)
  assert.ok(types.includes('WebPage'), `Missing WebPage schema on ${route}`)
  if (route !== '/') {
    assert.ok(types.includes('BreadcrumbList'), `Missing BreadcrumbList schema on ${route}`)
  }
}

// 3. Verify 404.html has noindex
const notFoundHtml = fs.readFileSync(path.join(DIST_DIR, '404.html'), 'utf8')
assert.match(notFoundHtml, /<meta name="robots" content="noindex, nofollow"/i)

console.log(
  `ALL CHECKS PASSED: ${EXPECTED_ROUTES.length} routes, sitemap, robots, og-image, ${webpAssets.length} WebP assets, and JSON-LD validated.`,
)
