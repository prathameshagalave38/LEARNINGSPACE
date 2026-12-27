export interface CookiePreferences {
  essential: true
  functional: boolean
  analytics: boolean
  updatedAt: string
}

const STORAGE_KEY = 'ls_cookie_consent_v1'
const OPEN_SETTINGS_EVENT = 'ls:open-cookie-settings'
const CONSENT_CHANGED_EVENT = 'ls:cookie-consent-changed'

export function getSavedConsent(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>
    return {
      essential: true,
      functional: Boolean(parsed.functional),
      analytics: Boolean(parsed.analytics),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    }
  } catch {
    return null
  }
}

export function saveConsent(prefs: Omit<CookiePreferences, 'essential' | 'updatedAt'>): CookiePreferences {
  const next: CookiePreferences = {
    essential: true,
    functional: prefs.functional,
    analytics: prefs.analytics,
    updatedAt: new Date().toISOString(),
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage quota / private mode errors gracefully
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: next }))
  return next
}

export function canLoadOptionalAnalytics(): boolean {
  const saved = getSavedConsent()
  return Boolean(saved?.analytics)
}

export function reopenCookieSettings() {
  window.dispatchEvent(new CustomEvent(OPEN_SETTINGS_EVENT))
}

export function onOpenCookieSettings(handler: () => void): () => void {
  window.addEventListener(OPEN_SETTINGS_EVENT, handler)
  return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handler)
}

export function onConsentChanged(handler: (prefs: CookiePreferences) => void): () => void {
  const listener = (e: Event) => {
    const detail = (e as CustomEvent<CookiePreferences>).detail
    if (detail) handler(detail)
  }
  window.addEventListener(CONSENT_CHANGED_EVENT, listener)
  return () => window.removeEventListener(CONSENT_CHANGED_EVENT, listener)
}
