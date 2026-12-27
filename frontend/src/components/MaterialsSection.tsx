import { MATERIAL_CATEGORIES } from '../data/landingData'
import { SpriteIcon } from './SpriteIcon'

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
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#64748B]">
            Explore organized academic resources designed to support your diploma studies.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MATERIAL_CATEGORIES.map((category, idx) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.title)}
              className="group flex flex-col items-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-5 py-8 text-center transition-colors hover:border-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <SpriteIcon
                src="/assets/materials-sprite.webp"
                cols={4}
                rows={2}
                index={idx}
                size={64}
                label={`${category.title} illustration`}
              />
              <h3 className="mt-4 text-[17px] font-semibold text-[#102A43] transition-colors group-hover:text-[#2563EB]">
                {category.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-[#64748B]">
                {category.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
