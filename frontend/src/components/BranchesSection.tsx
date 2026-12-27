import {
  ArrowRight,
  Building2,
  CircuitBoard,
  Cog,
  Cpu,
  Globe,
  Layers,
  Radio,
  Zap,
} from 'lucide-react'
import { BRANCHES, type BranchItem } from '../data/landingData'

const BRANCH_ICONS: Record<BranchItem['iconName'], typeof Cpu> = {
  Cpu,
  Globe,
  Cog,
  Building2,
  Zap,
  CircuitBoard,
  Radio,
  Layers,
}

interface BranchesSectionProps {
  onSelectBranch: (branchName: string) => void
}

export function BranchesSection({ onSelectBranch }: BranchesSectionProps) {
  return (
    <section id="branches" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[640px]">
          <h2 className="text-[30px] font-semibold tracking-tight text-[#102A43] sm:text-[36px]">
            Explore Engineering Branches
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#64748B]">
            Find academic resources organized according to your engineering branch and semester.
          </p>
          <p className="mt-1.5 text-[13px] text-[#64748B]">
            Proposed diploma branch coverage—catalog availability expands progressively.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BRANCHES.map((branch) => {
            const IconComponent = BRANCH_ICONS[branch.iconName]
            return (
              <article
                key={branch.id}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 transition-colors hover:border-[#2563EB]/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#102A43]">
                      <IconComponent size={18} strokeWidth={1.5} />
                    </span>
                    <span className="text-[12px] font-medium text-[#64748B] tabular-nums">
                      {branch.code}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-semibold text-[#102A43]">
                    {branch.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#64748B]">
                    {branch.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => onSelectBranch(branch.name)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#2563EB] transition-colors hover:text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                  >
                    <span>Explore Branch</span>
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
