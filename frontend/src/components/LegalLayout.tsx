import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { navigateTo, SITE_CONFIG } from '../config/siteConfig'

export interface TocItem {
  id: string
  label: string
}

interface LegalLayoutProps {
  title: string
  subtitle: string
  breadcrumb: string
  toc?: TocItem[]
  children: ReactNode
}

export function LegalLayout({
  title,
  subtitle,
  breadcrumb,
  toc = [],
  children,
}: LegalLayoutProps) {
  return (
    <main className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[13px] text-[#64748B]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('/')
            }}
            className="font-medium text-[#2563EB] hover:text-[#102A43]"
          >
            Home
          </a>
          <ChevronRight size={14} strokeWidth={1.5} aria-hidden="true" />
          <span className="text-[#172033]" aria-current="page">
            {breadcrumb}
          </span>
        </nav>

        {/* Page Header */}
        <header className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8">
          <p className="text-[13px] font-medium text-[#2563EB]">{SITE_CONFIG.brandName}</p>
          <h1 className="mt-2 text-[30px] font-semibold tracking-tight text-[#102A43] sm:text-[38px]">
            {title}
          </h1>
          <p className="mt-3 max-w-[68ch] text-[16px] leading-[1.65] text-[#64748B]">
            {subtitle}
          </p>
          <p className="mt-4 text-[13px] text-[#64748B]">
            Last Updated: <time dateTime={SITE_CONFIG.lastUpdated}>{SITE_CONFIG.lastUpdatedDisplay}</time>
          </p>
        </header>

        {/* Content + Optional TOC Grid */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {toc.length > 0 && (
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="sticky top-24 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5">
                <h2 className="text-[14px] font-semibold text-[#102A43]">On this page</h2>
                <ul className="mt-3 space-y-2 text-[13px]">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded py-1 text-[#64748B] transition-colors hover:text-[#2563EB]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}

          <article
            className={`${
              toc.length > 0 ? 'lg:col-span-8 xl:col-span-9' : 'lg:col-span-12'
            } rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 sm:p-8`}
          >
            <div className="max-w-[74ch] space-y-8 text-[15px] leading-[1.75] text-[#172033]">
              {children}
            </div>
          </article>
        </div>
      </div>
    </main>
  )
}
