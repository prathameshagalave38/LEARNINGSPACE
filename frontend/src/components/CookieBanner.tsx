import { Button } from '@astryxdesign/core/Button'
import { ShieldCheck, X } from 'lucide-react'
import { useState } from 'react'

export function CookieBanner() {
  const [dismissed, setDismissed] = useState(false)
  const [showPrefs, setShowPrefs] = useState(false)
  const [optionalEnabled, setOptionalEnabled] = useState(false)

  if (dismissed) {
    return null
  }

  return (
    <div
      role="region"
      aria-label="Cookie consent preview"
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-[680px] rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-md sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#102A43]">
            <ShieldCheck size={17} strokeWidth={1.5} />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[15px] font-semibold text-[#102A43]">Your Privacy Matters</p>
              <span className="rounded bg-[#F8FAFC] px-1.5 py-0.5 text-[11px] font-medium text-[#64748B] border border-[#E2E8F0]">
                UI Preview
              </span>
            </div>
            <p className="mt-1 text-[13px] leading-[1.55] text-[#64748B]">
              We use essential cookies to keep Learning Space working properly and optional cookies
              to understand website usage. No optional analytics trackers are active on this preview.
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Dismiss cookie banner"
          onClick={() => setDismissed(true)}
          className="rounded-md p-1 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#102A43]"
        >
          <X size={16} strokeWidth={1.5} />
        </button>
      </div>

      {showPrefs && (
        <div className="mt-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-[13px]">
          <div className="flex items-center justify-between">
            <span className="font-medium text-[#102A43]">Essential Cookies</span>
            <span className="text-[12px] text-[#64748B]">Always Active</span>
          </div>
          <label className="mt-2 flex cursor-pointer items-center justify-between">
            <span className="font-medium text-[#102A43]">Optional Usage Cookies</span>
            <input
              type="checkbox"
              checked={optionalEnabled}
              onChange={(e) => setOptionalEnabled(e.target.checked)}
              className="h-4 w-4 accent-[#2563EB]"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
        <Button
          label={showPrefs ? 'Save Preferences' : 'Manage Preferences'}
          variant="ghost"
          size="sm"
          onClick={() => {
            if (showPrefs) {
              setDismissed(true)
            } else {
              setShowPrefs(true)
            }
          }}
        />
        <Button
          label="Reject Optional"
          variant="secondary"
          size="sm"
          onClick={() => {
            setOptionalEnabled(false)
            setDismissed(true)
          }}
        />
        <Button
          label="Accept All"
          variant="primary"
          size="sm"
          onClick={() => {
            setOptionalEnabled(true)
            setDismissed(true)
          }}
        />
      </div>
    </div>
  )
}
