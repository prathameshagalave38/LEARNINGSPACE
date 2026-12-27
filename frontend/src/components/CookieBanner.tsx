import { Button } from '@astryxdesign/core/Button'
import { ShieldCheck, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navigateTo } from '../config/siteConfig'
import {
  getSavedConsent,
  onOpenCookieSettings,
  saveConsent,
} from '../utils/cookieConsent'

export function CookieBanner() {
  const [visible, setVisible] = useState(() => getSavedConsent() === null)
  const [showPrefs, setShowPrefs] = useState(false)
  const [functionalEnabled, setFunctionalEnabled] = useState(
    () => getSavedConsent()?.functional ?? false,
  )
  const [analyticsEnabled, setAnalyticsEnabled] = useState(
    () => getSavedConsent()?.analytics ?? false,
  )
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    return onOpenCookieSettings(() => {
      const current = getSavedConsent()
      setFunctionalEnabled(current?.functional ?? false)
      setAnalyticsEnabled(current?.analytics ?? false)
      setShowPrefs(true)
      setVisible(true)
      window.setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 20)
    })
  }, [])

  useEffect(() => {
    if (!visible) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisible(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [visible])

  if (!visible) {
    return null
  }

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-[680px] rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-md sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#102A43]">
            <ShieldCheck size={17} strokeWidth={1.5} />
          </span>
          <div>
            <p className="text-[15px] font-semibold text-[#102A43]">Your Privacy Matters</p>
            <p className="mt-1 text-[13px] leading-[1.55] text-[#64748B]">
              We use essential storage to keep Learning Space working properly and optional
              preferences to understand website usage. Currently no optional analytics trackers are
              active. Read our{' '}
              <a
                href="/cookie-policy"
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo('/cookie-policy')
                }}
                className="font-medium text-[#2563EB] hover:underline"
              >
                Cookie Policy
              </a>
              .
            </p>
          </div>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close cookie banner"
          onClick={() => setVisible(false)}
          className="rounded-md p-1 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <X size={16} strokeWidth={1.5} />
        </button>
      </div>

      {showPrefs && (
        <div className="mt-3 space-y-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-[13px]">
          <div className="flex items-center justify-between">
            <span className="font-medium text-[#102A43]">Essential Storage</span>
            <span className="text-[12px] text-[#64748B]">Always Active</span>
          </div>
          <label className="flex cursor-pointer items-center justify-between">
            <span className="font-medium text-[#102A43]">Optional Functional Preferences</span>
            <input
              type="checkbox"
              checked={functionalEnabled}
              onChange={(e) => setFunctionalEnabled(e.target.checked)}
              className="h-4 w-4 accent-[#2563EB]"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between">
            <span className="font-medium text-[#102A43]">Optional Analytics (Currently Inactive)</span>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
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
              saveConsent({ functional: functionalEnabled, analytics: analyticsEnabled })
              setVisible(false)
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
            setFunctionalEnabled(false)
            setAnalyticsEnabled(false)
            saveConsent({ functional: false, analytics: false })
            setVisible(false)
          }}
        />
        <button
          type="button"
          onClick={() => {
            setFunctionalEnabled(true)
            setAnalyticsEnabled(true)
            saveConsent({ functional: true, analytics: true })
            setVisible(false)
          }}
          className="inline-flex h-8 items-center justify-center rounded-lg bg-[#2563EB] px-3.5 text-[13px] font-medium text-[#FFFFFF] transition-[background-color,transform] duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          Accept All
        </button>
      </div>
    </div>
  )
}
