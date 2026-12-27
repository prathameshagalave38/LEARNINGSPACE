import { ArrowUp, Info, X } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { BranchesSection } from './components/BranchesSection'
import { CookieBanner } from './components/CookieBanner'
import { ExperiencePreviewSection } from './components/ExperiencePreviewSection'
import { FaqSection } from './components/FaqSection'
import { FinalCtaSection } from './components/FinalCtaSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { HowItWorksSection } from './components/HowItWorksSection'
import { LatestResourcesSection } from './components/LatestResourcesSection'
import { MaterialsSection } from './components/MaterialsSection'
import { Navbar } from './components/Navbar'
import { PopularSubjectsSection } from './components/PopularSubjectsSection'
import { SeoHead } from './components/SeoHead'
import { StatsStrip } from './components/StatsStrip'
import { WhyChooseSection } from './components/WhyChooseSection'
import { ROUTES } from './config/siteConfig'

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
)
const CookiePolicyPage = lazy(() =>
  import('./pages/CookiePolicyPage').then((m) => ({ default: m.CookiePolicyPage })),
)
const CopyrightPolicyPage = lazy(() =>
  import('./pages/CopyrightPolicyPage').then((m) => ({ default: m.CopyrightPolicyPage })),
)
const DisclaimerPage = lazy(() =>
  import('./pages/DisclaimerPage').then((m) => ({ default: m.DisclaimerPage })),
)
const FaqPage = lazy(() => import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })))
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })),
)
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })))

const SECTION_IDS = [
  'home',
  'branches',
  'materials',
  'why-choose',
  'recent-resources',
  'experience',
  'faq',
]

function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1)
  }
  return pathname || '/'
}

export function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname))
  const [activeSection, setActiveSection] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [notice, setNotice] = useState<string | null>(null)
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)
      if (currentPath !== '/') return
      const scrollPos = window.scrollY + 120
      for (let i = SECTION_IDS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(SECTION_IDS[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(SECTION_IDS[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentPath])

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query)
    if (query) {
      document.getElementById('recent-resources')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const routeMeta = Object.values(ROUTES).find((r) => r.path === currentPath)

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return (
          <main>
            <HeroSection onSearchSubmit={handleSearchSubmit} />
            <StatsStrip />
            <BranchesSection
              onSelectBranch={(name) =>
                setNotice(
                  `${name} catalog view will connect in Phase 1. Preview the interactive layout below.`,
                )
              }
            />
            <MaterialsSection
              onSelectCategory={(title) =>
                setNotice(`${title} filtering will connect to the live catalog in Phase 1.`)
              }
            />
            <HowItWorksSection />
            <WhyChooseSection />
            <LatestResourcesSection
              searchQuery={searchQuery}
              onViewResource={(title) =>
                setNotice(
                  `"${title}" is a sample preview entry. Live PDF access connects in Phase 1.`,
                )
              }
            />
            <PopularSubjectsSection
              onExploreSubject={(name) =>
                setNotice(
                  `"${name}" is an illustrative subject example. Full subject pages launch in Phase 1.`,
                )
              }
            />
            <ExperiencePreviewSection />
            <FaqSection />
            <FinalCtaSection />
          </main>
        )
      case '/about':
        return <AboutPage />
      case '/contact':
        return <ContactPage />
      case '/faq':
        return <FaqPage />
      case '/privacy-policy':
        return <PrivacyPolicyPage />
      case '/terms-and-conditions':
        return <TermsPage />
      case '/cookie-policy':
        return <CookiePolicyPage />
      case '/disclaimer':
        return <DisclaimerPage />
      case '/copyright-policy':
        return <CopyrightPolicyPage />
      default:
        return <NotFoundPage />
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033]">
      <SeoHead
        title={routeMeta?.title ?? 'Page Not Found – Learning Space'}
        description={
          routeMeta?.description ??
          'The requested page could not be found on Learning Space.'
        }
        path={currentPath}
        breadcrumbLabel={routeMeta?.breadcrumb}
        isNotFound={!routeMeta}
      />

      <Navbar
        currentPath={currentPath}
        activeSection={activeSection}
        onAuthNotice={(action) =>
          setNotice(
            `${action} is planned for a future phase. This release focuses on public resource discovery and informational pages.`,
          )
        }
      />

      {notice && (
        <div
          role="status"
          className="border-b border-[#2563EB]/20 bg-[#E0F2FE] px-4 py-2.5 text-[#102A43]"
        >
          <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 text-[13px]">
            <div className="flex items-center gap-2">
              <Info size={16} strokeWidth={1.5} className="shrink-0 text-[#2563EB]" />
              <span>{notice}</span>
            </div>
            <button
              type="button"
              aria-label="Dismiss notice"
              onClick={() => setNotice(null)}
              className="rounded p-1 text-[#102A43] hover:bg-[#FFFFFF]/60"
            >
              <X size={15} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}

      {
        <Suspense
          fallback={
            <div className="mx-auto max-w-[1240px] px-4 py-16 text-[14px] text-[#64748B]">
              Loading page...
            </div>
          }
        >
          {renderPage()}
        </Suspense>
      }

      <Footer />

      <CookieBanner />

      {showBackToTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed right-5 bottom-24 z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#102A43] shadow-sm transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <ArrowUp size={18} strokeWidth={1.5} />
        </button>
      )}
    </div>
  )
}

export default App
