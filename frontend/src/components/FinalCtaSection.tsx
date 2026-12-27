import { ArrowRight } from 'lucide-react'

export function FinalCtaSection() {
  return (
    <section className="bg-[#102A43] py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[680px] text-center">
          <h2 className="text-[30px] font-semibold tracking-tight text-[#FFFFFF] sm:text-[40px]">
            Make Your Learning Journey Simpler.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#E0F2FE]/85 sm:text-[17px]">
            Explore organized academic resources and take the next step in your learning journey.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#materials"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-[15px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <span>Explore Study Materials</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </a>
            <a
              href="#branches"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-[#38BDF8]/40 bg-transparent px-5 text-[15px] font-medium text-[#FFFFFF] transition-colors hover:border-[#38BDF8] hover:bg-[#FFFFFF]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              Explore Branches
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
