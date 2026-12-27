export interface RouteMeta {
  path: string
  title: string
  description: string
  breadcrumb: string
}

export const SITE_CONFIG = {
  brandName: 'Learning Space',
  tagline: 'Learn Better. Grow Further.',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://learningspace.in',
  supportEmail: '[SUPPORT_EMAIL]',
  privacyEmail: '[PRIVACY_EMAIL]',
  copyrightEmail: '[COPYRIGHT_EMAIL]',
  grievanceContact: '[GRIEVANCE_OR_CONTACT_PLACEHOLDER]',
  jurisdiction: '[CITY_OR_STATE_INDIA_PLACEHOLDER], India',
  lastUpdated: '2026-12-27',
  lastUpdatedDisplay: 'December 27, 2026',
  independenceDisclosure:
    'Learning Space is an independent educational resource platform. It is not affiliated with, endorsed by, sponsored by, or officially connected to MSBTE or any government authority.',
} as const

export const ROUTES: Record<string, RouteMeta> = {
  home: {
    path: '/',
    title: 'Learning Space – Diploma Engineering Study Materials, Notes & Question Papers',
    description:
      'Explore organized diploma engineering study materials, engineering notes, MSBTE curriculum references, previous year question papers, and model answer papers on Learning Space.',
    breadcrumb: 'Home',
  },
  about: {
    path: '/about',
    title: 'About Us – Learning Space',
    description:
      'Learn about Learning Space, an independent educational resource platform built to help diploma engineering students organize and access study materials.',
    breadcrumb: 'About Us',
  },
  contact: {
    path: '/contact',
    title: 'Contact Us – Learning Space',
    description:
      'Contact Learning Space for general questions, feedback, broken link reports, incorrect study materials, privacy inquiries, or copyright concerns.',
    breadcrumb: 'Contact Us',
  },
  faq: {
    path: '/faq',
    title: 'Frequently Asked Questions – Learning Space',
    description:
      'Find honest answers about Learning Space, its independent status, study material sources, Google Drive links, and content reporting.',
    breadcrumb: 'FAQ',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy – Learning Space',
    description:
      'Read the Learning Space Privacy Policy detailing current data practices, cookies, third-party services, and user rights under applicable Indian law.',
    breadcrumb: 'Privacy Policy',
  },
  terms: {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions – Learning Space',
    description:
      'Review the Terms and Conditions governing educational use, intellectual property, third-party links, and responsibilities on Learning Space.',
    breadcrumb: 'Terms & Conditions',
  },
  cookies: {
    path: '/cookie-policy',
    title: 'Cookie Policy – Learning Space',
    description:
      'Understand how Learning Space uses essential storage and optional cookie preferences, and manage your browser and site settings.',
    breadcrumb: 'Cookie Policy',
  },
  disclaimer: {
    path: '/disclaimer',
    title: 'Disclaimer – Learning Space',
    description:
      'Important educational disclaimer and MSBTE non-affiliation notice for Learning Space.',
    breadcrumb: 'Disclaimer',
  },
  copyright: {
    path: '/copyright-policy',
    title: 'Copyright & Content Removal Policy – Learning Space',
    description:
      'Read Learning Space’s copyright ownership disclosures and submit a structured content review or takedown notice.',
    breadcrumb: 'Copyright & Content Policy',
  },
}

export function navigateTo(path: string, hash?: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`
  const targetUrl = hash ? `${normalized}#${hash}` : normalized
  if (window.location.pathname !== normalized || window.location.hash !== (hash ? `#${hash}` : '')) {
    window.history.pushState({}, '', targetUrl)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
  if (hash) {
    window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
