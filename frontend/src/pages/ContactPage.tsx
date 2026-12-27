import { AlertCircle, CheckCircle2, Copy } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { LegalLayout, type TocItem } from '../components/LegalLayout'
import { navigateTo, SITE_CONFIG } from '../config/siteConfig'

const TOC: TocItem[] = [
  { id: 'contact-channels', label: 'Contact Channels' },
  { id: 'report-issue', label: 'Incorrect Material & Broken Links' },
  { id: 'copyright-privacy', label: 'Copyright & Privacy Inquiries' },
  { id: 'feedback', label: 'Contact & Issue Draft Form' },
]

const CATEGORIES = [
  'General Question',
  'Website Feedback',
  'Incorrect Study Material',
  'Broken Link',
  'Copyright Complaint',
  'Privacy Question',
  'Technical Issue',
  'Suggestion',
] as const

export function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('General Question')
  const [urlOrSubject, setUrlOrSubject] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setCopied(false)

    if (honeypot.trim()) {
      // Bot trap
      return
    }
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message details.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    if (message.trim().length < 15) {
      setError('Please provide at least 15 characters describing your request or issue.')
      return
    }

    const summary = [
      `Category: ${category}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      urlOrSubject.trim() ? `Subject / URL: ${urlOrSubject.trim()}` : null,
      `Message:\n${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')

    setPreparedSummary(summary)
  }

  const handleCopy = async () => {
    if (!preparedSummary) return
    try {
      await navigator.clipboard.writeText(preparedSummary)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <LegalLayout
      title="Contact Us"
      subtitle="Reach out with questions, feedback, broken-link reports, incorrect material flags, privacy inquiries, or copyright notices."
      breadcrumb="Contact Us"
      toc={TOC}
    >
      <section id="contact-channels">
        <h2 className="text-[22px] font-semibold text-[#102A43]">1. Contact Channels</h2>
        <p className="mt-3 text-[#64748B]">
          Learning Space is currently in its public landing-page release phase. Verified support
          email addresses will be published once the backend support workflow is connected. Until
          then, use the configurable contact placeholders below:
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <p className="text-[13px] font-semibold text-[#102A43]">General &amp; Feedback</p>
            <p className="mt-1 text-[13px] text-[#2563EB]">{SITE_CONFIG.supportEmail}</p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <p className="text-[13px] font-semibold text-[#102A43]">Privacy Questions</p>
            <p className="mt-1 text-[13px] text-[#2563EB]">{SITE_CONFIG.privacyEmail}</p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <p className="text-[13px] font-semibold text-[#102A43]">Copyright Concerns</p>
            <p className="mt-1 text-[13px] text-[#2563EB]">{SITE_CONFIG.copyrightEmail}</p>
          </div>
        </div>
      </section>

      <section id="report-issue">
        <h2 className="text-[22px] font-semibold text-[#102A43]">
          2. Reporting Incorrect Materials, Broken Links &amp; Technical Issues
        </h2>
        <p className="mt-3 text-[#64748B]">
          When reporting a broken PDF link, mislabeled K-Scheme/I-Scheme subject, wrong semester, or
          technical bug, please include the Branch, Scheme, Semester, Subject Code, and page URL so
          we can locate and verify the issue quickly.
        </p>
      </section>

      <section id="copyright-privacy">
        <h2 className="text-[22px] font-semibold text-[#102A43]">
          3. Copyright Complaints &amp; Privacy Inquiries
        </h2>
        <p className="mt-3 text-[#64748B]">
          For formal copyright removal requests, please review the required details on our{' '}
          <a
            href="/copyright-policy"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('/copyright-policy')
            }}
            className="font-medium text-[#2563EB] hover:underline"
          >
            Copyright &amp; Content Removal Policy
          </a>{' '}
          page. For data and privacy questions, see our{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('/privacy-policy')
            }}
            className="font-medium text-[#2563EB] hover:underline"
          >
            Privacy Policy
          </a>
          .
        </p>
      </section>

      <section id="feedback">
        <h2 className="text-[22px] font-semibold text-[#102A43]">
          4. Prepare a Contact or Issue Message
        </h2>
        <p className="mt-2 text-[14px] text-[#64748B]">
          Because no backend email API is connected on this static landing build, submitting this
          form validates your details and formats a ready-to-send message instead of pretending an
          email was delivered.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          {/* Honeypot field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Leave blank</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#102A43]">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] text-[#172033] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#102A43]">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] text-[#172033] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-category" className="block text-[13px] font-medium text-[#102A43]">
                Topic Category
              </label>
              <select
                id="contact-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as (typeof CATEGORIES)[number])}
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] text-[#172033] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-ref" className="block text-[13px] font-medium text-[#102A43]">
                Subject Code or Page URL (Optional)
              </label>
              <input
                id="contact-ref"
                type="text"
                value={urlOrSubject}
                onChange={(e) => setUrlOrSubject(e.target.value)}
                placeholder="e.g. 313302 or /branches"
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] text-[#172033] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#102A43]">
              Message Details
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your question, feedback, or issue clearly"
              className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] text-[#172033] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-[#DC2626]/30 bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]"
            >
              <AlertCircle size={16} strokeWidth={1.5} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-[#2563EB] px-5 text-[14px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            Validate &amp; Format Message
          </button>
        </form>

        {preparedSummary && (
          <div className="mt-6 rounded-xl border border-[#2563EB]/30 bg-[#E0F2FE]/40 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#102A43]">
                <CheckCircle2 size={18} strokeWidth={1.5} className="text-[#2563EB]" />
                <p className="text-[14px] font-semibold">
                  Formatted Message Ready (No Backend Mail Server Active Yet)
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-[12px] font-medium text-[#102A43] hover:border-[#2563EB]"
              >
                <Copy size={14} strokeWidth={1.5} />
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-3.5 text-[13px] text-[#172033]">
              {preparedSummary}
            </pre>
          </div>
        )}
      </section>
    </LegalLayout>
  )
}
