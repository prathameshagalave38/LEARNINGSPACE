import { useEffect, useState } from 'react'
import { LegalLayout, type TocItem } from '../components/LegalLayout'
import { navigateTo, SITE_CONFIG } from '../config/siteConfig'
import {
  getSavedConsent,
  onConsentChanged,
  reopenCookieSettings,
  type CookiePreferences,
} from '../utils/cookieConsent'

const TOC: TocItem[] = [
  { id: 'what-are-cookies', label: 'What Cookies Are' },
  { id: 'why-used', label: 'Why Websites Use Them' },
  { id: 'categories', label: 'Cookie Categories' },
  { id: 'current-status', label: 'Current Active Storage' },
  { id: 'manage', label: 'Manage & Reopen Settings' },
  { id: 'browser-controls', label: 'Browser-Level Controls' },
  { id: 'contact', label: 'Contact Information' },
]

export function CookiePolicyPage() {
  const [savedPrefs, setSavedPrefs] = useState<CookiePreferences | null>(() => getSavedConsent())

  useEffect(() => {
    return onConsentChanged((prefs) => setSavedPrefs(prefs))
  }, [])

  return (
    <LegalLayout
      title="Cookie Policy"
      subtitle="Clear information about essential storage, optional cookie preferences, and how your consent choices are enforced."
      breadcrumb="Cookie Policy"
      toc={TOC}
    >
      <section id="what-are-cookies">
        <h2 className="text-[20px] font-semibold text-[#102A43]">1. What Cookies Are</h2>
        <p className="mt-2.5 text-[#64748B]">
          Cookies and browser storage (such as <code>localStorage</code>) are small pieces of data
          stored on your device by websites to remember preferences, maintain sessions, or measure
          site usage.
        </p>
      </section>

      <section id="why-used">
        <h2 className="text-[20px] font-semibold text-[#102A43]">2. Why Websites Use Cookies</h2>
        <p className="mt-2.5 text-[#64748B]">
          Websites use essential storage to keep core features working reliably, and optional
          cookies—when enabled with user consent—for functional enhancements, analytics, or future
          advertising.
        </p>
      </section>

      <section id="categories">
        <h2 className="text-[20px] font-semibold text-[#102A43]">3. Cookie Categories</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[#64748B]">
          <li>
            <strong>Essential Cookies / Storage:</strong> Required to remember your privacy consent
            choice and keep basic site navigation functioning. Cannot be disabled via site toggles.
          </li>
          <li>
            <strong>Functional Cookies (Optional):</strong> Intended for remembering optional UI
            preferences (e.g., preferred branch or view filters) if enabled.
          </li>
          <li>
            <strong>Analytics Cookies (Optional):</strong> Intended to understand aggregate website
            usage. Currently, <strong>no analytics provider is active</strong>; if added later,
            analytics scripts will only load when Analytics consent is enabled.
          </li>
          <li>
            <strong>Advertising Cookies (Future Only):</strong> Not active on this site. If
            advertising (such as Google AdSense) is introduced in a future phase, this policy and
            consent controls will be updated prior to activation.
          </li>
          <li>
            <strong>Third-Party Cookies:</strong> External links (such as Google Drive) may set
            cookies under their own domain and policies when you visit them.
          </li>
        </ul>
      </section>

      <section id="current-status">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          4. Current Active Storage &amp; Duration
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Currently, Learning Space writes only one local preference key—
          <code>ls_cookie_consent_v1</code> in browser <code>localStorage</code>—which persists
          until you clear your browser data or update your preferences.
        </p>
        <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-[14px]">
          <p className="font-semibold text-[#102A43]">Your Current Saved Preference</p>
          {savedPrefs ? (
            <p className="mt-1 text-[#64748B]">
              Essential: <strong>Active</strong> · Functional:{' '}
              <strong>{savedPrefs.functional ? 'Enabled' : 'Disabled'}</strong> · Analytics:{' '}
              <strong>{savedPrefs.analytics ? 'Enabled' : 'Disabled'}</strong>
            </p>
          ) : (
            <p className="mt-1 text-[#64748B]">No preference saved yet (optional tracking disabled).</p>
          )}
        </div>
      </section>

      <section id="manage">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          5. Manage or Reopen Cookie Settings
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          You can review, accept, reject, or customize your optional cookie preferences at any time
          using the button below:
        </p>
        <div className="mt-4">
          <button
            type="button"
            onClick={() => reopenCookieSettings()}
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#2563EB] px-5 text-[14px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            Reopen Cookie Settings
          </button>
        </div>
      </section>

      <section id="browser-controls">
        <h2 className="text-[20px] font-semibold text-[#102A43]">6. Browser-Level Controls</h2>
        <p className="mt-2.5 text-[#64748B]">
          You can also block or delete cookies and site data directly through your browser settings
          (Chrome, Firefox, Safari, Edge).
        </p>
      </section>

      <section id="contact">
        <h2 className="text-[20px] font-semibold text-[#102A43]">7. Contact Information</h2>
        <p className="mt-2.5 text-[#64748B]">
          For questions about cookies or privacy, contact <strong>{SITE_CONFIG.privacyEmail}</strong>{' '}
          or visit{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('/contact')
            }}
            className="font-medium text-[#2563EB] hover:underline"
          >
            Contact Us
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  )
}
