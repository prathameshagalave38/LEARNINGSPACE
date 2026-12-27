import { Button } from '@astryxdesign/core/Button'
import { ArrowRight, BookOpen, FileCheck2, FileText, FolderTree, Search, X } from 'lucide-react'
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
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Brand Intro, Headline, Search, CTAs */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1 text-[13px] font-medium text-[#102A43]">
            <span className="h-2 w-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
            <span>Learning Space · MSBTE Diploma Resources</span>
          </div>

          <h1 className="mt-5 text-[36px] font-semibold leading-[1.12] tracking-tight text-[#102A43] sm:text-[48px] lg:text-[56px]">
            Learn Better. Grow Further.
          </h1>

          <p className="mt-5 max-w-[580px] text-[16px] leading-[1.65] text-[#64748B] sm:text-[17px]">
            Your academic journey, organized in one place. Explore engineering study materials,
            semester-wise notes, MSBTE syllabus, previous year question papers and more.
          </p>

          {/* Search Component */}
          <form onSubmit={handleSubmit} className="mt-7 max-w-[580px]" role="search">
            <label htmlFor="hero-resource-search" className="sr-only">
              Search subjects, notes, syllabus, question papers
            </label>
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:rounded-xl sm:border sm:border-[#E2E8F0] sm:bg-[#FFFFFF] sm:p-1.5 sm:shadow-xs focus-within:border-[#2563EB]">
              <div className="relative flex flex-1 items-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] sm:border-0">
                <Search
                  size={18}
                  strokeWidth={1.5}
                  className="pointer-events-none ml-3.5 shrink-0 text-[#64748B]"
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
                  placeholder="Search subjects, notes, syllabus, question papers..."
                  className="w-full bg-transparent px-3 py-3 text-[15px] text-[#172033] placeholder:text-[#64748B] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear search"
                    className="mr-2 rounded-md p-1 text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <X size={16} strokeWidth={1.5} />
                  </button>
                )}
              </div>
              <Button
                type="submit"
                label="Search"
                variant="primary"
                size="md"
              />
            </div>
            {searchFeedback && (
              <p className="mt-2 text-[13px] text-[#2563EB]" role="status">
                {searchFeedback}
              </p>
            )}
          </form>

          {/* Primary & Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Button
              label="Explore Study Materials"
              variant="primary"
              size="lg"
              href="#materials"
              endContent={<ArrowRight size={16} strokeWidth={1.5} />}
            />
            <Button
              label="Browse Branches"
              variant="secondary"
              size="lg"
              href="#branches"
            />
          </div>
        </div>

        {/* Right Column: Crafted Academic Resource Workspace Preview */}
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-xs sm:p-6">
            {/* Workspace Header */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#102A43]">
                  <FolderTree size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-[#102A43]">
                    Resource Structure Preview
                  </p>
                  <p className="text-[12px] text-[#64748B]">
                    Computer Engineering · K-Scheme · Sem 3
                  </p>
                </div>
              </div>
              <span className="rounded-md bg-[#E0F2FE] px-2 py-0.5 text-[12px] font-medium text-[#102A43] tabular-nums">
                313302
              </span>
            </div>

            {/* Active Subject Block */}
            <div className="mt-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
              <p className="text-[12px] font-medium text-[#64748B]">Selected Subject</p>
              <p className="mt-0.5 text-[15px] font-semibold text-[#102A43]">
                Database Management System
              </p>
            </div>

            {/* Organized Resource Rows */}
            <div className="mt-4 space-y-2.5">
              <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] border-l-2 border-l-[#2563EB] bg-[#FFFFFF] px-3.5 py-3">
                <div className="flex items-center gap-3">
                  <FileText size={18} strokeWidth={1.5} className="shrink-0 text-[#2563EB]" />
                  <div>
                    <p className="text-[14px] font-medium text-[#172033]">K-Scheme Syllabus</p>
                    <p className="text-[12px] text-[#64748B]">Curriculum &amp; Course Outcomes</p>
                  </div>
                </div>
                <span className="text-[12px] font-medium text-[#64748B]">PDF</span>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] border-l-2 border-l-[#38BDF8] bg-[#FFFFFF] px-3.5 py-3">
                <div className="flex items-center gap-3">
                  <BookOpen size={18} strokeWidth={1.5} className="shrink-0 text-[#102A43]" />
                  <div>
                    <p className="text-[14px] font-medium text-[#172033]">Previous Question Papers</p>
                    <p className="text-[12px] text-[#64748B]">Winter &amp; Summer Sessions</p>
                  </div>
                </div>
                <span className="text-[12px] font-medium text-[#64748B]">PDF</span>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] border-l-2 border-l-[#102A43] bg-[#FFFFFF] px-3.5 py-3">
                <div className="flex items-center gap-3">
                  <FileCheck2 size={18} strokeWidth={1.5} className="shrink-0 text-[#102A43]" />
                  <div>
                    <p className="text-[14px] font-medium text-[#172033]">Model Answer Papers</p>
                    <p className="text-[12px] text-[#64748B]">Marking Scheme Solutions</p>
                  </div>
                </div>
                <span className="text-[12px] font-medium text-[#64748B]">PDF</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
