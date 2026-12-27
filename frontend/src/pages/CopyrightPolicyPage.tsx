import { AlertCircle, CheckCircle2, Copy } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { LegalLayout, type TocItem } from '../components/LegalLayout'
import { navigateTo, SITE_CONFIG } from '../config/siteConfig'

const TOC: TocItem[] = [
  { id: 'ownership', label: '1. Copyright Ownership' },
  { id: 'original-content', label: '2. Original Content' },
  { id: 'third-party-resources', label: '3. Third-Party Materials & Trademarks' },
  { id: 'review-framework', label: '4. Content Review Framework' },
  { id: 'external-links', label: '5. External Resource Links' },
  { id: 'user-submitted', label: '6. User-Submitted Materials' },
  { id: 'how-to-report', label: '7. How to Report Concerns' },
  { id: 'required-info', label: '8. Required Complaint Info' },
  { id: 'verification-review', label: '9–11. Verification & Review' },
  { id: 'counter-notice', label: '12–13. Response & Repeat Reports' },
  { id: 'notice-form', label: '14. Takedown Notice Formatter' },
]

export function CopyrightPolicyPage() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [workDesc, setWorkDesc] = useState('')
  const [infringingUrl, setInfringingUrl] = useState('')
  const [ownershipBasis, setOwnershipBasis] = useState('')
  const [evidence, setEvidence] = useState('')
  const [goodFaith, setGoodFaith] = useState(false)
  const [accuracy, setAccuracy] = useState(false)
  const [signature, setSignature] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [formattedNotice, setFormattedNotice] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setCopied(false)

    if (
      !fullName.trim() ||
      !email.trim() ||
      !workDesc.trim() ||
      !infringingUrl.trim() ||
      !ownershipBasis.trim() ||
      !signature.trim()
    ) {
      setError('Please complete all required fields, including your electronic signature.')
      return
    }
    if (!goodFaith || !accuracy) {
      setError('You must confirm both the good-faith and accuracy declarations.')
      return
    }

    const noticeText = [
      'COPYRIGHT REVIEW / REMOVAL NOTICE',
      `Complainant Full Name: ${fullName.trim()}`,
      `Contact Email: ${email.trim()}`,
      `Copyrighted Work Description: ${workDesc.trim()}`,
      `Exact URL on Learning Space: ${infringingUrl.trim()}`,
      `Ownership / Authorization Basis: ${ownershipBasis.trim()}`,
      evidence.trim() ? `Supporting Evidence: ${evidence.trim()}` : null,
      'Good-Faith Declaration: Confirmed',
      'Accuracy Declaration: Confirmed',
      `Electronic Signature: ${signature.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')

    setFormattedNotice(noticeText)
  }

  return (
    <LegalLayout
      title="Copyright & Content Removal Policy"
      subtitle="Transparent copyright ownership disclosures and structured content review and takedown process aligned with Indian copyright principles."
      breadcrumb="Copyright & Content Policy"
      toc={TOC}
    >
      <section id="ownership">
        <h2 className="text-[20px] font-semibold text-[#102A43]">1. Copyright Ownership</h2>
        <p className="mt-2.5 text-[#64748B]">
          Learning Space respects the intellectual property rights of authors, educators,
          publishers, and institutions under the <strong>Indian Copyright Act, 1957</strong> and
          applicable rules. Displaying an educational disclaimer or linking to an external file does
          not automatically make copyright distribution lawful, and Learning Space does not claim
          immunity from valid copyright claims.
        </p>
      </section>

      <section id="original-content">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          2. Original Learning Space Content
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Original study notes, website UI, and documentation created specifically for Learning Space
          belong to Learning Space or their respective authors and may not be republished
          commercially without permission.
        </p>
      </section>

      <section id="third-party-resources">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          3. Third-Party Educational Resources, Books &amp; MSBTE Trademarks
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Educational resources from third-party creators, publishers, or academic bodies—including
          textbooks, commercial reference guides, third-party study notes, question papers, model
          answers, and practical manuals—remain the property of their respective rights holders.
          Section 52 of the Indian Copyright Act, 1957 provides narrow statutory fair-dealing
          exceptions (such as private/personal use, research, and specific instructional uses),
          which depend on the specific facts of each work and use.
        </p>
        <p className="mt-2.5 text-[#64748B]">
          <strong>MSBTE Trademarks &amp; Logos:</strong> The name “MSBTE”, “Maharashtra State Board
          of Technical Education”, and any official MSBTE emblems, logos, or institutional marks
          belong exclusively to MSBTE. Learning Space does not use MSBTE logos without verified
          written permission and references the MSBTE name solely for educational identification.
        </p>
      </section>

      <section id="review-framework">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          4. Content Ownership &amp; Verification Framework
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Before any study resource is published to the live catalog, it is classified under our
          content review framework. Only materials with verified publishable status are permitted in
          public listings; unverified or restricted items are blocked from publication:
        </p>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[#64748B]">
          <li>
            <strong>Original Learning Space Content:</strong> Created directly for Learning Space
            (publishable).
          </li>
          <li>
            <strong>Officially Sourced Material:</strong> Sourced from official publications whose
            reproduction terms permit non-misleading, attributed use and do not include third-party
            copyrighted works (publishable after check).
          </li>
          <li>
            <strong>Third-Party Material:</strong> Authored by external creators or publishers;
            requires documented permission or valid license before publication.
          </li>
          <li>
            <strong>Permission Verified:</strong> Written permission or open license confirmed
            (publishable).
          </li>
          <li>
            <strong>Permission Unverified:</strong> Ownership or redistribution rights unclear
            (held back; not published).
          </li>
          <li>
            <strong>Restricted / Do Not Publish:</strong> Commercial textbooks, paid guides, or
            restricted materials (never published).
          </li>
          <li>
            <strong>Removal Requested:</strong> Subject to an active review or takedown notice
            (unpublished/restricted pending resolution).
          </li>
        </ul>
      </section>

      <section id="external-links">
        <h2 className="text-[20px] font-semibold text-[#102A43]">5. External Resource Links</h2>
        <p className="mt-2.5 text-[#64748B]">
          Where Learning Space references or links to documents stored on external services such as
          Google Drive, we will review complaints regarding such links and disable or remove the
          reference on Learning Space where appropriate.
        </p>
      </section>

      <section id="user-submitted">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          6. User-Submitted Materials (If Implemented)
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Public user uploads are not currently enabled. If contributor uploads are introduced in a
          future phase, contributors will be required to confirm they hold the rights or license to
          share submitted materials.
        </p>
      </section>

      <section id="how-to-report">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          7. How to Report Copyright Concerns
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Rights holders or authorized agents may submit a complaint to{' '}
          <strong>{SITE_CONFIG.copyrightEmail}</strong> using the required elements below (informed
          by Rule 75 of the Copyright Rules, 2013 where applicable).
        </p>
      </section>

      <section id="required-info">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          8. Required Complaint Information
        </h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[#64748B]">
          <li>Complainant’s full name and contact email.</li>
          <li>Clear description of the copyrighted work.</li>
          <li>Exact URL of the allegedly infringing material on Learning Space.</li>
          <li>Explanation of ownership or authorization (and why statutory exceptions do not apply).</li>
          <li>Supporting evidence (such as publication link or registration details).</li>
          <li>Good-faith declaration, accuracy declaration, and electronic signature.</li>
        </ul>
      </section>

      <section id="verification-review">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          9–11. Verification, Review &amp; Temporary Restriction
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Upon receiving a complete notice, we log the complaint, verify complainant identity and
          URL details, and—where a prima facie claim is established—temporarily restrict or remove
          access to the material while preserving relevant review records. We do not promise
          automatic removal for incomplete or abusive notices, and specific statutory timelines
          should be confirmed with qualified legal counsel.
        </p>
      </section>

      <section id="counter-notice">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          12–13. Counter-Notification &amp; Repeat Reports
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Where content was restricted in error or falls under valid authorization/statutory
          exceptions, affected parties may submit a written response with supporting evidence.
          Repeat or abusive false infringement claims may be rejected or documented.
        </p>
      </section>

      <section id="notice-form">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          14. Prepare a Copyright Removal Notice
        </h2>
        <p className="mt-2 text-[14px] text-[#64748B]">
          This form validates your notice locally and formats it for sending to{' '}
          <strong>{SITE_CONFIG.copyrightEmail}</strong> (no backend submission endpoint is active
          yet).
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cp-name" className="block text-[13px] font-medium text-[#102A43]">
                Complainant Full Name *
              </label>
              <input
                id="cp-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="cp-email" className="block text-[13px] font-medium text-[#102A43]">
                Contact Email *
              </label>
              <input
                id="cp-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cp-work" className="block text-[13px] font-medium text-[#102A43]">
              Description of Copyrighted Work *
            </label>
            <textarea
              id="cp-work"
              rows={2}
              value={workDesc}
              onChange={(e) => setWorkDesc(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cp-url" className="block text-[13px] font-medium text-[#102A43]">
              Exact URL of Allegedly Infringing Material *
            </label>
            <input
              id="cp-url"
              type="url"
              value={infringingUrl}
              onChange={(e) => setInfringingUrl(e.target.value)}
              placeholder="https://learningspace.in/..."
              className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cp-basis" className="block text-[13px] font-medium text-[#102A43]">
              Explanation of Ownership or Authorization *
            </label>
            <textarea
              id="cp-basis"
              rows={2}
              value={ownershipBasis}
              onChange={(e) => setOwnershipBasis(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cp-evidence" className="block text-[13px] font-medium text-[#102A43]">
              Supporting Evidence / Reference Link (Optional)
            </label>
            <input
              id="cp-evidence"
              type="text"
              value={evidence}
              onChange={(e) => setEvidence(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div className="space-y-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-[13px] text-[#172033]">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={goodFaith}
                onChange={(e) => setGoodFaith(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#2563EB]"
              />
              <span>
                I have a good-faith belief that the disputed use is not authorized by the copyright
                owner, its agent, or the law.
              </span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={accuracy}
                onChange={(e) => setAccuracy(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#2563EB]"
              />
              <span>
                I declare that the information in this notice is accurate and that I am the
                copyright owner or authorized to act on the owner’s behalf.
              </span>
            </label>
          </div>

          <div>
            <label htmlFor="cp-sig" className="block text-[13px] font-medium text-[#102A43]">
              Electronic Signature (Type Full Name) *
            </label>
            <input
              id="cp-sig"
              type="text"
              value={signature}
              onChange={(e) => setSignature(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] focus:border-[#2563EB] focus:bg-[#FFFFFF] focus:outline-none"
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
            Validate &amp; Format Notice
          </button>
        </form>

        {formattedNotice && (
          <div className="mt-6 rounded-xl border border-[#2563EB]/30 bg-[#E0F2FE]/40 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#102A43]">
                <CheckCircle2 size={18} strokeWidth={1.5} className="text-[#2563EB]" />
                <p className="text-[14px] font-semibold">Formatted Copyright Notice</p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(formattedNotice)
                  setCopied(true)
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-[12px] font-medium text-[#102A43]"
              >
                <Copy size={14} strokeWidth={1.5} />
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-3.5 text-[13px] text-[#172033]">
              {formattedNotice}
            </pre>
          </div>
        )}

        <p className="mt-6 text-[13px] text-[#64748B]">
          See also:{' '}
          <a
            href="/disclaimer"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('/disclaimer')
            }}
            className="font-medium text-[#2563EB] hover:underline"
          >
            Disclaimer
          </a>{' '}
          ·{' '}
          <a
            href="/terms-and-conditions"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('/terms-and-conditions')
            }}
            className="font-medium text-[#2563EB] hover:underline"
          >
            Terms &amp; Conditions
          </a>
        </p>
      </section>
    </LegalLayout>
  )
}
