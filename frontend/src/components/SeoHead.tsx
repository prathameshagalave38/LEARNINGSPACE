import { useEffect } from 'react'
import { SITE_CONFIG } from '../config/siteConfig'

interface SeoHeadProps {
  title: string
  description: string
  path: string
  breadcrumbLabel?: string
  isNotFound?: boolean
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function SeoHead({
  title,
  description,
  path,
  breadcrumbLabel,
  isNotFound = false,
}: SeoHeadProps) {
  useEffect(() => {
    const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '')
    const canonicalUrl = `${baseUrl}${path === '/' ? '/' : path}`

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', isNotFound ? 'noindex, nofollow' : 'index, follow')

    const ogImageUrl = `${baseUrl}/og-image.png`

    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName)
    upsertMeta('property', 'og:image', ogImageUrl)
    upsertMeta('property', 'og:image:width', '1200')
    upsertMeta('property', 'og:image:height', '630')
    upsertMeta(
      'property',
      'og:image:alt',
      'Learning Space – Independent Diploma Engineering Study Resource Platform',
    )

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', ogImageUrl)

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', canonicalUrl)

    // Structured Data (JSON-LD)
    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        url: baseUrl,
        description:
          'An independent educational resource platform organizing diploma engineering study materials and curriculum references.',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.brandName,
        url: baseUrl,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url: canonicalUrl,
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_CONFIG.brandName,
          url: baseUrl,
        },
      },
    ]

    if (path !== '/' && breadcrumbLabel && !isNotFound) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${baseUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: breadcrumbLabel,
            item: canonicalUrl,
          },
        ],
      })
    }

    let ldScript = document.head.querySelector<HTMLScriptElement>('script[data-ls-jsonld]')
    if (!ldScript) {
      ldScript = document.createElement('script')
      ldScript.type = 'application/ld+json'
      ldScript.setAttribute('data-ls-jsonld', 'true')
      document.head.appendChild(ldScript)
    }
    ldScript.textContent = JSON.stringify(schemas)
  }, [title, description, path, breadcrumbLabel, isNotFound])

  return null
}
