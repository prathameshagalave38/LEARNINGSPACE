import { PLATFORM_HIGHLIGHTS } from '../data/landingData'

export function StatsStrip() {
  return (
    <section
      aria-label="Platform overview"
      className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-8"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORM_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="border-l-2 border-[#E2E8F0] pl-4"
            >
              <p className="text-[13px] font-medium text-[#64748B]">{item.label}</p>
              <p className="mt-1 text-[17px] font-semibold text-[#102A43]">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
