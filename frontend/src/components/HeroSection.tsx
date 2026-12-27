import { ArrowRight, Search, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'

interface HeroSectionProps {
  onSearchSubmit: (query: string) => void
}

export function HeroSection({ onSearchSubmit }: HeroSectionProps) {
  const [query, setQuery] = useState('')
  const [searchFeedback, setSearchFeedback] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) {
      setSearchFeedback('Enter a subject name, subject code, or material type to preview search.')
      return
    }
    setSearchFeedback(`Showing landing page preview matches for "${trimmed}" below.`)
    onSearchSubmit(trimmed)
  }

  const handleClear = () => {
    setQuery('')
    setSearchFeedback(null)
    onSearchSubmit('')
  }

  return (
    <section
      id="home"
      className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Brand Intro, Headline, Search, CTAs */}
        <div className="lg:col-span-6">
          <p className="text-[13px] font-medium text-[#64748B]">
            Learning Space · Independent Diploma Resources
          </p>

          <h1 className="mt-3 text-[36px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#102A43] sm:text-[48px] lg:text-[52px]">
            Learn Better. Grow Further.
          </h1>

          <p className="mt-4 max-w-[540px] text-[16px] leading-[1.65] text-[#64748B] sm:text-[17px]">
            Your academic journey, organized in one place. Explore engineering study materials,
            semester-wise notes, MSBTE syllabus, previous year question papers and more.
          </p>

          {/* Search Component */}
          <form onSubmit={handleSubmit} className="mt-8 max-w-[540px]" role="search">
            <label htmlFor="hero-resource-search" className="sr-only">
              Search subjects, codes, notes or question papers
            </label>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:rounded-xl sm:border sm:border-[#E2E8F0] sm:bg-[#F8FAFC] sm:p-1.5 focus-within:border-[#2563EB] focus-within:bg-[#FFFFFF]">
              <div className="relative flex flex-1 items-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] sm:border-0 sm:bg-transparent">
                <Search
                  size={18}
                  strokeWidth={1.5}
                  className="pointer-events-none ml-3 shrink-0 text-[#64748B]"
                />
                <input
                  id="hero-resource-search"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    if (!e.target.value.trim()) {
                      setSearchFeedback(null)
                      onSearchSubmit('')
                    }
                  }}
                  placeholder="Search subjects, codes, notes or papers"
                  className="w-full bg-transparent px-3 py-3 text-[15px] text-[#172033] placeholder:text-[#64748B] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear search"
                    className="mr-2 rounded-md p-1 text-[#64748B] transition-colors hover:bg-[#E2E8F0]/60 hover:text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <X size={16} strokeWidth={1.5} />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] px-5 text-[14px] font-medium text-[#FFFFFF] transition-[background-color,transform] duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Search
              </button>
            </div>
            {searchFeedback && (
              <p className="mt-2 text-[13px] text-[#2563EB]" role="status">
                {searchFeedback}
              </p>
            )}
          </form>

          {/* Primary & Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#materials"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[15px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              <span>Explore Study Materials</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </a>
            <a
              href="#branches"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-5 text-[15px] font-medium text-[#102A43] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              Browse Branches
            </a>
          </div>
        </div>

        {/* Right Column: Canva-Generated Academic Workspace Visual */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl bg-[#FFFFFF]">
            <img
              src="/assets/hero-workspace.webp"
              alt="Modern diploma engineering academic workspace with laptop, engineering textbooks, drafting compass, and digital study notes"
              width={1600}
              height={1200}
              decoding="async"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
