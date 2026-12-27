import { ArrowRight, Code2, Cpu, Database, Globe, Network, Terminal } from 'lucide-react'
import { POPULAR_SUBJECTS, type PopularSubject } from '../data/landingData'

const SUBJECT_ICONS: Record<PopularSubject['iconName'], typeof Terminal> = {
  Terminal,
  Code2,
  Database,
  Cpu,
  Network,
  Globe,
}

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
          <p className="mt-3 text-[16px] leading-[1.6] text-[#64748B]">
            Illustrative diploma engineering subjects showing how subject-level study hubs are
            organized.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_SUBJECTS.map((subject) => {
            const IconComponent = SUBJECT_ICONS[subject.iconName]
            return (
              <article
                key={subject.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-colors hover:border-[#2563EB]/50 hover:bg-[#FFFFFF]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#102A43]">
                      <IconComponent size={18} strokeWidth={1.5} />
                    </span>
                    <span className="text-[12px] font-medium text-[#64748B]">
                      {subject.code}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-semibold text-[#102A43]">
                    {subject.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#64748B]">
                    {subject.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => onExploreSubject(subject.name)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#2563EB] transition-colors hover:text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                  >
                    <span>Explore Subject</span>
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
