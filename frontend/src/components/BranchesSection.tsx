import { Button } from '@astryxdesign/core/Button'
import { BRANCHES } from '../data/landingData'
import { SpriteIcon } from './SpriteIcon'

interface BranchesSectionProps {
  onSelectBranch: (branchName: string) => void
}

export function BranchesSection({ onSelectBranch }: BranchesSectionProps) {
  return (
    <section id="branches" className="bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[640px]">
          <h2 className="text-[30px] font-semibold tracking-tight text-[#102A43] sm:text-[36px]">
            Explore Engineering Branches
          </h2>
          <p className="mt-2.5 text-[16px] leading-[1.6] text-[#64748B]">
            Find academic resources organized according to your engineering branch and semester.
          </p>
        </div>

        {/* Clean 4x2 minimal grid powered by single Canva PNG sprite sheet */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BRANCHES.map((branch, idx) => (
            <button
              key={branch.id}
              type="button"
              onClick={() => onSelectBranch(branch.name)}
              className="group flex flex-col items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-6 py-9 text-center transition-colors hover:border-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <SpriteIcon
                src="/assets/branches-sprite.webp"
                cols={4}
                rows={2}
                index={idx}
                size={68}
                label={`${branch.name} icon`}
              />
              <h3 className="mt-4 text-[17px] font-semibold leading-[1.35] text-[#102A43] transition-colors group-hover:text-[#2563EB]">
                {branch.name}
              </h3>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Button
            label="Browse All Branches"
            variant="secondary"
            size="md"
            href="#experience"
          />
          <p className="text-[13px] text-[#64748B]">
            Proposed diploma branch coverage—catalog availability expands progressively.
          </p>
        </div>
      </div>
    </section>
  )
}
