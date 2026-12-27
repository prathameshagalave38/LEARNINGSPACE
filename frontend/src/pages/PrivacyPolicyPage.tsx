import { LegalLayout, type TocItem } from '../components/LegalLayout'
import { navigateTo, SITE_CONFIG } from '../config/siteConfig'

const TOC: TocItem[] = [
  { id: 'intro-scope', label: '1. Introduction & Scope' },
  { id: 'info-collect', label: '2. Information We May Collect' },
  { id: 'not-collected', label: '3. Not Intentionally Collected' },
  { id: 'user-provided', label: '4. User-Provided Information' },
  { id: 'auto-technical', label: '5. Technical Information' },
  { id: 'accounts-future', label: '6. Accounts & Auth (Future)' },
  { id: 'how-used', label: '7. How We Use Information' },
  { id: 'cookies', label: '8. Cookies & Local Storage' },
  { id: 'analytics', label: '9. Analytics & Performance' },
  { id: 'third-party', label: '10. Third-Party Services' },
  { id: 'gdrive-external', label: '11. Google Drive & External Links' },
  { id: 'storage-security', label: '12. Data Storage & Security' },
  { id: 'retention', label: '13. Data Retention' },
  { id: 'sharing', label: '14. Data Sharing & Disclosure' },
  { id: 'rights-dpdp', label: '15. Privacy Rights & DPDP Act' },
  { id: 'children', label: '16. Children & Student Safety' },
  { id: 'external-sites', label: '17. Third-Party Websites' },
  { id: 'changes', label: '18. Policy Changes' },
  { id: 'contact', label: '19. Privacy Contact' },
]

export function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="Transparent explanation of what data Learning Space does and does not process in its current build, how cookie preferences work, and applicable Indian data protection context."
      breadcrumb="Privacy Policy"
      toc={TOC}
    >
      <section id="intro-scope">
        <h2 className="text-[20px] font-semibold text-[#102A43]">1. Introduction and Scope</h2>
        <p className="mt-2.5 text-[#64748B]">
          This Privacy Policy explains how {SITE_CONFIG.brandName} handles information when you
          visit this website. Because transparency is important, this policy reflects the{' '}
          <strong>actual current technical implementation</strong> of the website and clearly
          distinguishes active functionality from planned future features.
        </p>
      </section>

      <section id="info-collect">
        <h2 className="text-[20px] font-semibold text-[#102A43]">2. Information We May Collect</h2>
        <p className="mt-2.5 text-[#64748B]">
          In the current public landing-page build, Learning Space does not operate user accounts,
          server-side databases, or analytics trackers. When you interact with the site, only
          minimal browser-level or standard hosting request data may occur (explained in Sections
          4–5 below).
        </p>
      </section>

      <section id="not-collected">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          3. Information We Do Not Intentionally Collect
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          We do not intentionally collect sensitive personal data (such as financial details,
          government ID numbers, biometric data, or precise GPS location), and we do not run
          advertising trackers or cross-site behavioral profiling on this version of the site.
        </p>
      </section>

      <section id="user-provided">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          4. Information Provided Directly by Users
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          The Contact Us and Copyright Policy pages provide client-side validation forms that format
          your inquiry locally in your browser so you can copy and send it once official email
          channels are configured. No form submission is currently transmitted to a backend server.
        </p>
      </section>

      <section id="auto-technical">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          5. Automatically Collected Technical Information
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          When your browser loads pages or assets, standard web infrastructure (such as your hosting
          provider or Google Fonts for loading Plus Jakarta Sans) receives standard HTTP request
          metadata—such as your IP address, browser user-agent, and requested URL—under their own
          operational and privacy policies.
        </p>
      </section>

      <section id="accounts-future">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          6. Account and Authentication Information (Future Feature)
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          User registration, login, email verification, and personalized dashboards are{' '}
          <strong>not yet implemented</strong>. If introduced in a future phase, this policy will be
          updated before launch to specify exact fields, authentication methods, and retention rules.
        </p>
      </section>

      <section id="how-used">
        <h2 className="text-[20px] font-semibold text-[#102A43]">7. How We Use Information</h2>
        <p className="mt-2.5 text-[#64748B]">
          Any local preference data (such as your cookie consent choice) is used strictly to
          remember your privacy preference on your device and to keep the website functioning
          reliably.
        </p>
      </section>

      <section id="cookies">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          8. Cookies and Similar Technologies
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          We store your cookie preference selection in browser <code>localStorage</code> under{' '}
          <code>ls_cookie_consent_v1</code>. For full details and preference controls, see our{' '}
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
      </section>

      <section id="analytics">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          9. Analytics and Website Performance
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          No optional analytics scripts (such as Google Analytics) are currently loaded on Learning
          Space. If optional analytics are added in the future, they will remain disabled unless you
          explicitly grant consent via the Cookie Preferences controls.
        </p>
      </section>

      <section id="third-party">
        <h2 className="text-[20px] font-semibold text-[#102A43]">10. Third-Party Services</h2>
        <p className="mt-2.5 text-[#64748B]">
          Currently, the frontend loads typography from Google Fonts. Future platform phases plan
          to use <strong>MongoDB Atlas</strong> (for structured catalog metadata and user account
          management), <strong>Cloudflare R2</strong> (for self-created notes and authorized file
          delivery), <strong>Python FastAPI</strong> hosting, and transactional email providers.
          None of these backend or storage integrations are active on this static build; each will
          be governed by their respective privacy policies once enabled.
        </p>
      </section>

      <section id="gdrive-external">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          11. Google Drive and External Resources
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          When future resource links open Google Drive or other external repositories, those
          external services may process technical connection data or cookies independently under
          Google’s or the respective provider’s terms and privacy policies.
        </p>
      </section>

      <section id="storage-security">
        <h2 className="text-[20px] font-semibold text-[#102A43]">12. Data Storage and Security</h2>
        <p className="mt-2.5 text-[#64748B]">
          Because this build operates as a static frontend without a live MongoDB Atlas database or
          Cloudflare R2 bucket connected, no personal user profiles are stored on Learning Space
          servers. We do not claim server-side encryption or regional data residency for planned
          systems that are not yet deployed.
        </p>
      </section>

      <section id="retention">
        <h2 className="text-[20px] font-semibold text-[#102A43]">13. Data Retention</h2>
        <p className="mt-2.5 text-[#64748B]">
          Local cookie preferences remain in your browser until you clear browser storage or update
          your preferences. Retention schedules for future backend logs or user accounts will be
          defined and published before those systems go live.
        </p>
      </section>

      <section id="sharing">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          14. Data Sharing and Disclosure
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          We do not sell personal data. Information would only be disclosed where required by
          applicable Indian law or valid legal process.
        </p>
      </section>

      <section id="rights-dpdp">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          15. User Privacy Choices and Indian Legal Context (DPDP Act, 2023 &amp; Rules, 2025)
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          India’s Digital Personal Data Protection Act, 2023 (DPDP Act) and the Digital Personal
          Data Protection Rules, 2025 (notified by MeitY in November 2025) follow a{' '}
          <strong>phased commencement schedule</strong>—with institutional provisions commencing
          first, Consent Manager rules following at 12 months, and core Data Fiduciary obligations
          (such as itemized notices, Data Principal access/correction/erasure rights, security
          safeguards, and breach reporting) scheduled to take effect 18 months after notification
          (May 2027).
        </p>
        <p className="mt-2.5 text-[#64748B]">
          As Learning Space introduces backend accounts or contact workflows in future phases, we
          aim to align with purpose limitation, data minimization, and consent principles. Certain
          operational obligations will require formal implementation and legal review prior to
          full-scale user data collection.
        </p>
      </section>

      <section id="children">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          16. Children’s Privacy and Student Safety
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Learning Space is aimed at diploma engineering students (typically post-secondary
          learners). We do not knowingly collect personal data from children under 18 without
          appropriate verifiable parental/guardian consent where required under applicable Indian
          law.
        </p>
      </section>

      <section id="external-sites">
        <h2 className="text-[20px] font-semibold text-[#102A43]">17. Third-Party Websites</h2>
        <p className="mt-2.5 text-[#64748B]">
          External websites linked from Learning Space operate under their own privacy policies and
          security practices.
        </p>
      </section>

      <section id="changes">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          18. Changes to This Privacy Policy
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          We may update this policy as new platform features (such as accounts, analytics, or
          contact backends) are introduced. The “Last Updated” date at the top reflects the latest
          revision.
        </p>
      </section>

      <section id="contact">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          19. Contact Information for Privacy Questions
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          For privacy inquiries, contact <strong>{SITE_CONFIG.privacyEmail}</strong> or visit our{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('/contact')
            }}
            className="font-medium text-[#2563EB] hover:underline"
          >
            Contact Us
          </a>{' '}
          page.
        </p>
      </section>
    </LegalLayout>
  )
}
