import { navigateTo } from '../config/siteConfig'

export function NotFoundPage() {
  return (
    <main className="bg-[#F8FAFC] py-20 sm:py-28">
      <div className="mx-auto max-w-[640px] px-4 text-center sm:px-6">
        <p className="text-[13px] font-semibold text-[#2563EB] tabular-nums">404</p>
        <h1 className="mt-2 text-[32px] font-semibold tracking-tight text-[#102A43] sm:text-[40px]">
          Page Not Found
        </h1>
        <p className="mt-3 text-[16px] leading-[1.6] text-[#64748B]">
          The page you requested does not exist or may have been moved. Use the links below to
          return to Learning Space.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('/')
            }}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-[#2563EB] px-5 text-[15px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#1D4ED8]"
          >
            Back to Home
          </a>
          <a
            href="/faq"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('/faq')
            }}
            className="inline-flex h-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-5 text-[15px] font-medium text-[#102A43] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            View FAQ
          </a>
        </div>
      </div>
    </main>
  )
}
