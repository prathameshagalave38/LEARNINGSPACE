import { BookOpen, Download, GitBranch, Layers } from 'lucide-react'
import { HOW_IT_WORKS_STEPS } from '../data/landingData'

const STEP_ICONS = [GitBranch, Layers, BookOpen, Download]

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[600px]">
          <h2 className="text-[30px] font-semibold tracking-tight text-[#102A43] sm:text-[36px]">
            Start Learning in Four Simple Steps
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#64748B]">
            Navigate directly from your engineering stream to the exact subject material you need.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-8">
          {/* Subtle connecting line on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-12 left-12 hidden h-px bg-[#E2E8F0] lg:block"
          />

          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const IconComponent = STEP_ICONS[idx]
            return (
              <div
                key={item.step}
                className="relative flex items-start gap-4 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 lg:flex-col lg:gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#E0F2FE] text-[#102A43]">
                    <IconComponent size={18} strokeWidth={1.5} />
                  </span>
                  <span className="text-[13px] font-semibold text-[#2563EB] tabular-nums">
                    {item.step}
                  </span>
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-[#102A43]">{item.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#64748B]">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
