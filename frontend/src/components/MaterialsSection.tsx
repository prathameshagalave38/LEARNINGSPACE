import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  ClipboardList,
  FileQuestion,
  FileText,
  FolderOpen,
  ListChecks,
  Wrench,
} from 'lucide-react'
import { MATERIAL_CATEGORIES, type MaterialCategory } from '../data/landingData'

const MATERIAL_ICONS: Record<MaterialCategory['iconName'], typeof BookOpen> = {
  BookOpen,
  FileText,
  FileQuestion,
  CheckSquare,
  Wrench,
  ClipboardList,
  ListChecks,
  FolderOpen,
}

interface MaterialsSectionProps {
  onSelectCategory: (categoryTitle: string) => void
}

export function MaterialsSection({ onSelectCategory }: MaterialsSectionProps) {
  return (
    <section
      id="materials"
      className="border-y border-[#E2E8F0] bg-[#FFFFFF] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[640px]">
          <h2 className="text-[30px] font-semibold tracking-tight text-[#102A43] sm:text-[36px]">
            Everything You Need to Learn
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#64748B]">
            Explore organized academic resources designed to support your diploma engineering
            studies.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MATERIAL_CATEGORIES.map((category) => {
            const IconComponent = MATERIAL_ICONS[category.iconName]
            return (
              <article
                key={category.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-colors hover:border-[#2563EB]/50 hover:bg-[#FFFFFF]"
              >
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#2563EB]">
                    <IconComponent size={18} strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-4 text-[18px] font-semibold text-[#102A43]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#64748B]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 pt-3">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.title)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#2563EB] transition-colors hover:text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                  >
                    <span>Explore Resources</span>
                    <ArrowRight size={15} strokeWidth={1.5} />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
