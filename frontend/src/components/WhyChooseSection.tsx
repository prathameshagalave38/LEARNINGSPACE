import { WHY_CHOOSE_BENEFITS } from '../data/landingData'
import { SpriteIcon } from './SpriteIcon'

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
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#64748B]">
            Built around clarity, scheme accuracy, and reliable access across devices.
          </p>
        </div>

        {/* Clean borderless editorial grid to break repetitive card monotony */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_BENEFITS.map((benefit, idx) => (
            <div key={benefit.title} className="flex flex-col items-start text-left">
              <SpriteIcon
                src="/assets/benefits-sprite.webp"
                cols={4}
                rows={2}
                index={idx}
                size={52}
                label={`${benefit.title} illustration`}
                className="mx-0"
              />
              <h3 className="mt-4 text-[16px] font-semibold text-[#102A43]">
                {benefit.title}
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-[#64748B]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
