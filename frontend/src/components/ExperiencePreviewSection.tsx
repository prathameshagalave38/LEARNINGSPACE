import { FileText, FolderOpen } from 'lucide-react'
import { useState } from 'react'
import { PREVIEW_CATALOG } from '../data/landingData'

export function ExperiencePreviewSection() {
  const branchKeys = Object.keys(PREVIEW_CATALOG)
  const [selectedBranch, setSelectedBranch] = useState(branchKeys[0])
  const [selectedSubjectIdx, setSelectedSubjectIdx] = useState(0)

  const currentBranch = PREVIEW_CATALOG[selectedBranch]
  const activeSubject = currentBranch.subjects[selectedSubjectIdx] ?? currentBranch.subjects[0]

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[660px]">
          <p className="text-[13px] font-medium text-[#2563EB]">
            Interface Preview
          </p>
          <h2 className="mt-2 text-[30px] font-semibold tracking-tight text-[#102A43] sm:text-[36px]">
            Your Study Resources, Better Organized.
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#64748B]">
            Preview how students will switch branches, select subjects, and locate verified PDFs
            without digging through scattered folders.
          </p>
        </div>

        {/* Interactive Browser Mockup */}
        <div className="mt-10 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <FolderOpen size={17} strokeWidth={1.5} className="text-[#2563EB]" />
              <span className="text-[14px] font-semibold text-[#102A43]">
                Resource Browser Preview
              </span>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sample branches">
              {branchKeys.map((key) => {
                const isSelected = key === selectedBranch
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedBranch(key)
                      setSelectedSubjectIdx(0)
                    }}
                    className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isSelected
                        ? 'bg-[#102A43] text-[#FFFFFF]'
                        : 'border border-[#E2E8F0] bg-[#FFFFFF] text-[#64748B] hover:text-[#102A43]'
                    }`}
                  >
                    {key}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Two-pane Mockup Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Subject List */}
            <div className="border-b border-[#E2E8F0] p-5 lg:col-span-5 lg:border-r lg:border-b-0">
              <p className="text-[12px] font-medium text-[#64748B]">
                {currentBranch.branchName} · Sample Subjects
              </p>
              <div className="mt-3 space-y-2">
                {currentBranch.subjects.map((subj, idx) => {
                  const isActive = idx === selectedSubjectIdx
                  return (
                    <button
                      key={subj.code}
                      type="button"
                      onClick={() => setSelectedSubjectIdx(idx)}
                      className={`w-full rounded-lg border p-3.5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        isActive
                          ? 'border-[#2563EB] bg-[#E0F2FE]/50'
                          : 'border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] font-semibold text-[#2563EB] tabular-nums">
                          {subj.code}
                        </span>
                        <span className="text-[12px] text-[#64748B]">{subj.semester}</span>
                      </div>
                      <p className="mt-1 text-[15px] font-semibold text-[#102A43]">
                        {subj.name}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Right: PDF Resource Preview Pane */}
            <div className="p-5 sm:p-6 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5">
                <div>
                  <p className="text-[12px] font-medium text-[#64748B] tabular-nums">
                    {activeSubject.code} · {activeSubject.semester}
                  </p>
                  <h3 className="text-[18px] font-semibold text-[#102A43]">
                    {activeSubject.name}
                  </h3>
                </div>
                <span className="rounded-md bg-[#E0F2FE] px-2.5 py-1 text-[12px] font-medium text-[#102A43]">
                  Preview Mode
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {activeSubject.files.map((file) => (
                  <div
                    key={file.title}
                    className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <FileText size={17} strokeWidth={1.5} className="shrink-0 text-[#2563EB]" />
                      <div>
                        <p className="text-[14px] font-medium text-[#172033]">{file.title}</p>
                        <p className="text-[12px] text-[#64748B]">{file.type}</p>
                      </div>
                    </div>
                    <span className="text-[12px] font-medium text-[#64748B]">PDF</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
