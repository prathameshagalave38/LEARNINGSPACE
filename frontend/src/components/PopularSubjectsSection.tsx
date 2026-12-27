import { POPULAR_SUBJECTS } from '../data/landingData'
import { SpriteIcon } from './SpriteIcon'

interface PopularSubjectsSectionProps {
  onExploreSubject: (subjectName: string) => void
}

export function PopularSubjectsSection({ onExploreSubject }: PopularSubjectsSectionProps) {
  return (
    <section className="border-y border-[#E2E8F0] bg-[#FFFFFF] py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[640px]">
          <h2 className="text-[30px] font-semibold tracking-tight text-[#102A43] sm:text-[36px]">
            Explore Popular Subjects
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#64748B]">
            Illustrative diploma engineering subjects showing how subject hubs are organized.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_SUBJECTS.map((subject, idx) => (
            <button
              key={subject.id}
              type="button"
              onClick={() => onExploreSubject(subject.name)}
              className="group flex flex-col items-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-6 py-8 text-center transition-colors hover:border-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <SpriteIcon
                src="/assets/subjects-sprite.webp"
                cols={3}
                rows={2}
                index={idx}
                size={68}
                label={`${subject.name} illustration`}
              />
              <h3 className="mt-4 text-[17px] font-semibold text-[#102A43] transition-colors group-hover:text-[#2563EB]">
                {subject.name}
              </h3>
              <p className="mt-1.5 text-[13px] leading-[1.5] text-[#64748B]">
                {subject.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
