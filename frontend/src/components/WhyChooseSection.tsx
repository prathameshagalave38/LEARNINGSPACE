import {
  BookCheck,
  Compass,
  FileDown,
  FolderKanban,
  LayoutGrid,
  RefreshCw,
  Smartphone,
  Users,
} from 'lucide-react'
import { WHY_CHOOSE_BENEFITS } from '../data/landingData'

const BENEFIT_ICONS = [
  FolderKanban,
  Compass,
  LayoutGrid,
  FileDown,
  Users,
  Smartphone,
  RefreshCw,
  BookCheck,
]

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="border-y border-[#E2E8F0] bg-[#FFFFFF] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[620px]">
          <h2 className="text-[30px] font-semibold tracking-tight text-[#102A43] sm:text-[36px]">
            Designed to Make Learning Simpler
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#64748B]">
            Built around clarity, scheme accuracy, and reliable access across devices.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_BENEFITS.map((benefit, idx) => {
            const IconComponent = BENEFIT_ICONS[idx]
            return (
              <div key={benefit.title} className="flex flex-col">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#102A43]">
                  <IconComponent size={18} strokeWidth={1.5} />
                </span>
                <h3 className="mt-4 text-[16px] font-semibold text-[#102A43]">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#64748B]">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
