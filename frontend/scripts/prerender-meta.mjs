import fs from 'node:fs'
import path from 'node:path'

const DIST_DIR = path.resolve('dist')
const SITE_URL = (process.env.VITE_SITE_URL || 'https://learningspace.in').replace(/\/$/, '')
const BRAND_NAME = 'Learning Space'

const ROUTES = [
  {
    path: '/',
    title: 'Learning Space – Diploma Engineering Study Materials, Notes & Question Papers',
    description:
      'Explore organized diploma engineering study materials, engineering notes, MSBTE curriculum references, previous year question papers, and model answer papers on Learning Space.',
    breadcrumb: 'Home',
  },
  {
    path: '/about',
    title: 'About Us – Learning Space',
    description:
      'Learn about Learning Space, an independent educational resource platform built to help diploma engineering students organize and access study materials.',
    breadcrumb: 'About Us',
  },
  {
    path: '/contact',
    title: 'Contact Us – Learning Space',
    description:
      'Contact Learning Space for general questions, feedback, broken link reports, incorrect study materials, privacy inquiries, or copyright concerns.',
    breadcrumb: 'Contact Us',
  },
  {
    path: '/faq',
    title: 'Frequently Asked Questions – Learning Space',
    description:
      'Find honest answers about Learning Space, its independent status, study material sources, Google Drive links, and content reporting.',
    breadcrumb: 'FAQ',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy – Learning Space',
    description:
      'Read the Learning Space Privacy Policy detailing current data practices, cookies, third-party services, and user rights under applicable Indian law.',
    breadcrumb: 'Privacy Policy',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions – Learning Space',
    description:
      'Review the Terms and Conditions governing educational use, intellectual property, third-party links, and responsibilities on Learning Space.',
    breadcrumb: 'Terms & Conditions',
  },
  {
    path: '/cookie-policy',
    title: 'Cookie Policy – Learning Space',
    description:
      'Understand how Learning Space uses essential storage and optional cookie preferences, and manage your browser and site settings.',
    breadcrumb: 'Cookie Policy',
  },
  {
    path: '/disclaimer',
    title: 'Disclaimer – Learning Space',
    description:
      'Important educational disclaimer and MSBTE non-affiliation notice for Learning Space.',
    breadcrumb: 'Disclaimer',
  },
  {
    path: '/copyright-policy',
    title: 'Copyright & Content Removal Policy – Learning Space',
    description:
      'Read Learning Space’s copyright ownership disclosures and submit a structured content review or takedown notice.',
    breadcrumb: 'Copyright & Content Policy',
  },
]

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildHeadTags(route, isNotFound = false) {
  const canonicalUrl = `${SITE_URL}${route.path === '/' ? '/' : route.path}`
  const ogImage = `${SITE_URL}/og-image.png`
  const robots = isNotFound ? 'noindex, nofollow' : 'index, follow'

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: BRAND_NAME,
      url: SITE_URL,
      description:
        'An independent educational resource platform organizing diploma engineering study materials and curriculum references.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: BRAND_NAME,
      url: SITE_URL,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: route.title,
      description: route.description,
      url: canonicalUrl,
      isPartOf: {
        '@type': 'WebSite',
        name: BRAND_NAME,
        url: SITE_URL,
      },
    },
  ]

  if (route.path !== '/' && route.breadcrumb && !isNotFound) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: route.breadcrumb, item: canonicalUrl },
      ],
    })
  }

  return [
    `    <title>${escapeHtml(route.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(route.description)}" />`,
    `    <meta name="robots" content="${robots}" />`,
    `    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `    <meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `    <meta property="og:site_name" content="${BRAND_NAME}" />`,
    `    <meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="Learning Space – Independent Diploma Engineering Study Resource Platform" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    `    <script type="application/ld+json" data-ls-jsonld="true">${JSON.stringify(schemas)}</script>`,
  ].join('\n')
}

function injectMeta(templateHtml, route, isNotFound = false) {
  const withoutDynamicMeta = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta[^>]+name="description"[^>]*>/gi, '')
    .replace(/<meta[^>]+name="robots"[^>]*>/gi, '')
    .replace(/<link[^>]+rel="canonical"[^>]*>/gi, '')
    .replace(/<meta[^>]+property="og:[^"]+"[^>]*>/gi, '')
    .replace(/<meta[^>]+name="twitter:[^"]+"[^>]*>/gi, '')
    .replace(/<script[^>]+data-ls-jsonld[^>]*>[\s\S]*?<\/script>/gi, '')

  const headTags = buildHeadTags(route, isNotFound)
  return withoutDynamicMeta.replace('</head>', `${headTags}\n  </head>`)
}

const templatePath = path.join(DIST_DIR, 'index.html')
const baseHtml = fs.readFileSync(templatePath, 'utf8')

for (const route of ROUTES) {
  const html = injectMeta(baseHtml, route, false)
  if (route.path === '/') {
    fs.writeFileSync(templatePath, html, 'utf8')
  } else {
    const outDir = path.join(DIST_DIR, route.path.slice(1))
    fs.mkdirSync(outDir, { recursive: true })
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8')
  }
}

const notFoundHtml = injectMeta(
  baseHtml,
  {
    path: '/404',
    title: 'Page Not Found – Learning Space',
    description: 'The requested page could not be found on Learning Space.',
    breadcrumb: '404',
  },
  true,
)
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8')

console.log(`Prerendered metadata for ${ROUTES.length} routes + 404.html`)
