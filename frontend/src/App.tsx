import { ArrowUp, Info, X } from 'lucide-react'
import { useEffect, useState } from 'react'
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
import { StatsStrip } from './components/StatsStrip'
import { WhyChooseSection } from './components/WhyChooseSection'

const SECTION_IDS = [
  'home',
  'branches',
  'materials',
  'why-choose',
  'recent-resources',
  'experience',
  'faq',
]

export function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [notice, setNotice] = useState<string | null>(null)
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)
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
  }, [])

  const showPreviewNotice = (message: string) => {
    setNotice(message)
  }

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query)
    if (query) {
      document.getElementById('recent-resources')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033]">
      <Navbar
        activeSection={activeSection}
        onAuthNotice={(action) =>
          showPreviewNotice(
            `${action} is planned for a future phase. This landing page focuses on public resource discovery.`,
          )
        }
      />

      {/* Non-intrusive Preview Status Bar when user clicks planned-phase items */}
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

      <main>
        <HeroSection onSearchSubmit={handleSearchSubmit} />
        <StatsStrip />
        <BranchesSection
          onSelectBranch={(name) =>
            showPreviewNotice(
              `${name} catalog view will connect in Phase 1. Preview the interactive layout below.`,
            )
          }
        />
        <MaterialsSection
          onSelectCategory={(title) =>
            showPreviewNotice(
              `${title} filtering will connect to the live catalog in Phase 1.`,
            )
          }
        />
        <HowItWorksSection />
        <WhyChooseSection />
        <LatestResourcesSection
          searchQuery={searchQuery}
          onViewResource={(title) =>
            showPreviewNotice(
              `"${title}" is a sample preview entry. Live PDF access connects in Phase 1.`,
            )
          }
        />
        <PopularSubjectsSection
          onExploreSubject={(name) =>
            showPreviewNotice(
              `"${name}" is an illustrative subject example. Full subject pages launch in Phase 1.`,
            )
          }
        />
        <ExperiencePreviewSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <Footer
        onPlaceholderClick={(label) =>
          showPreviewNotice(`${label} page will be published prior to public platform launch.`)
        }
      />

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
