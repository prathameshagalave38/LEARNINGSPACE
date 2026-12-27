import { Button } from '@astryxdesign/core/Button'
import { ArrowRight, FileText } from 'lucide-react'
import { filterPublishableResources } from '../config/contentRights'
import { SAMPLE_RESOURCES } from '../data/landingData'

interface LatestResourcesSectionProps {
  searchQuery: string
  onViewResource: (title: string) => void
}

export function LatestResourcesSection({
  searchQuery,
  onViewResource,
}: LatestResourcesSectionProps) {
  const publishable = filterPublishableResources(SAMPLE_RESOURCES)
  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filtered = normalizedQuery
    ? publishable.filter(
        (item) =>
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.branch.toLowerCase().includes(normalizedQuery) ||
          item.subject.toLowerCase().includes(normalizedQuery) ||
          item.subjectCode.toLowerCase().includes(normalizedQuery) ||
          item.resourceType.toLowerCase().includes(normalizedQuery),
      )
    : publishable

  return (
    <section id="recent-resources" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[30px] font-semibold tracking-tight text-[#102A43] sm:text-[36px]">
              Recently Added Resources
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#64748B]">
              Discover new and updated academic resources.
            </p>
            <p className="mt-1 text-[13px] text-[#64748B]">
              Sample preview entries shown below—live backend catalog integration follows in Phase 1.
            </p>
          </div>
          <Button
            label="View All Resources"
            variant="secondary"
            size="md"
            href="#experience"
            endContent={<ArrowRight size={15} strokeWidth={1.5} />}
          />
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center">
            <p className="text-[16px] font-semibold text-[#102A43]">
              No sample preview entries match "{searchQuery}"
            </p>
            <p className="mt-1.5 text-[14px] text-[#64748B]">
              Full keyword and subject-code search across the complete catalog connects in Phase 1.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {filtered.map((resource) => (
              <article
                key={resource.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 transition-colors hover:border-[#2563EB]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E0F2FE] px-2.5 py-1 text-[12px] font-medium text-[#102A43]">
                      <FileText size={13} strokeWidth={1.5} />
                      <span>{resource.resourceType}</span>
                    </span>
                    <span className="text-[12px] font-medium text-[#64748B]">
                      {resource.statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[17px] font-semibold leading-[1.4] text-[#102A43]">
                    {resource.title}
                  </h3>

                  <dl className="mt-4 space-y-1.5 border-t border-[#E2E8F0] pt-4 text-[13px]">
                    <div className="flex justify-between">
                      <dt className="text-[#64748B]">Branch</dt>
                      <dd className="font-medium text-[#172033]">{resource.branch}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#64748B]">Semester</dt>
                      <dd className="font-medium text-[#172033]">{resource.semester}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-[#64748B]">Subject</dt>
                      <dd className="font-medium text-[#172033] tabular-nums">
                        {resource.subjectCode} · {resource.subject}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5">
                  <Button
                    label="View Resource"
                    variant="secondary"
                    size="sm"
                    width="100%"
                    onClick={() => onViewResource(resource.title)}
                  />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
