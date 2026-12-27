import { LegalLayout, type TocItem } from '../components/LegalLayout'
import { navigateTo, SITE_CONFIG } from '../config/siteConfig'

const TOC: TocItem[] = [
  { id: 'acceptance', label: '1. Acceptance of Terms' },
  { id: 'eligibility', label: '2. Eligibility & Appropriate Use' },
  { id: 'purpose', label: '3. Educational Purpose' },
  { id: 'independent', label: '4. Independent Platform & MSBTE' },
  { id: 'accuracy', label: '5. Accuracy & Completeness' },
  { id: 'curriculum-refs', label: '6. Curriculum References' },
  { id: 'ip-rights', label: '7. Intellectual Property Rights' },
  { id: 'user-resp', label: '8. User Responsibilities' },
  { id: 'prohibited', label: '9. Prohibited Activities' },
  { id: 'redistribution', label: '10. Unauthorized Redistribution' },
  { id: 'external-links', label: '11. External Links' },
  { id: 'availability', label: '12. Website Availability' },
  { id: 'accounts', label: '13. Accounts (Future)' },
  { id: 'termination', label: '14. Suspension or Termination' },
  { id: 'liability', label: '15. Limitation of Liability' },
  { id: 'indemnification', label: '16. Indemnification' },
  { id: 'changes', label: '17. Changes to Terms' },
  { id: 'governing-law', label: '18. Governing Law (India)' },
  { id: 'contact', label: '19. Contact Information' },
]

export function TermsPage() {
  return (
    <LegalLayout
      title="Terms and Conditions"
      subtitle="Terms governing access to and educational use of the Learning Space platform."
      breadcrumb="Terms & Conditions"
      toc={TOC}
    >
      <section id="acceptance">
        <h2 className="text-[20px] font-semibold text-[#102A43]">1. Acceptance of Terms</h2>
        <p className="mt-2.5 text-[#64748B]">
          By accessing or using {SITE_CONFIG.brandName}, you agree to these Terms and Conditions. If
          you do not agree, please discontinue use of the website.
        </p>
      </section>

      <section id="eligibility">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          2. Eligibility and Appropriate Use
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          You may use this website only for lawful, personal, non-commercial educational reference
          in accordance with applicable Indian laws.
        </p>
      </section>

      <section id="purpose">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          3. Educational Purpose of the Platform
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Study materials, previews, and academic references on Learning Space are provided strictly
          for educational and reference purposes. Learning Space does not guarantee examination
          results, marks, passing status, admissions, or employment.
        </p>
      </section>

      <section id="independent">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          4. Independent Platform and MSBTE Non-Affiliation
        </h2>
        <p className="mt-2.5 text-[#64748B]">{SITE_CONFIG.independenceDisclosure}</p>
      </section>

      <section id="accuracy">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          5. Accuracy and Completeness of Study Materials
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          We strive to organize resources cleanly, but we do not guarantee that all notes, papers,
          or metadata are complete, current, or error-free. Students should verify important
          academic dates, syllabi, and circulars directly using official board sources.
        </p>
      </section>

      <section id="curriculum-refs">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          6. Academic References and Curriculum Information
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Branch names, schemes (K-Scheme, I-Scheme), semester structures, and subject codes are
          displayed for academic navigation and identification only.
        </p>
      </section>

      <section id="ip-rights">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          7. Intellectual Property Rights
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Original site copy, layout code, and Learning Space-created notes remain the intellectual
          property of their respective creators. Third-party documents and external resources remain
          subject to the copyright and licensing terms of their respective owners.
        </p>
      </section>

      <section id="user-resp">
        <h2 className="text-[20px] font-semibold text-[#102A43]">8. User Responsibilities</h2>
        <p className="mt-2.5 text-[#64748B]">
          Users are responsible for verifying critical academic details and respecting copyright
          notices attached to any downloaded or linked materials.
        </p>
      </section>

      <section id="prohibited">
        <h2 className="text-[20px] font-semibold text-[#102A43]">9. Prohibited Activities</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[#64748B]">
          <li>Automated scraping, bulk harvesting, or denial-of-service attempts.</li>
          <li>Uploading or submitting unlawful, infringing, or malicious content.</li>
          <li>Misrepresenting Learning Space as an official MSBTE or government portal.</li>
        </ul>
      </section>

      <section id="redistribution">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          10. Unauthorized Redistribution
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Users must not copy, mirror, republish, or commercially exploit platform materials or
          third-party resources without appropriate rights or written permission from the rightful
          owner.
        </p>
      </section>

      <section id="external-links">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          11. External Links and Third-Party Services
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          Links to Google Drive or other external websites are provided for convenience. Learning
          Space is not responsible for the availability, content, or policies of external services.
        </p>
      </section>

      <section id="availability">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          12. Website Availability and Maintenance
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          We may modify, update, or temporarily pause parts of the website for maintenance without
          prior notice.
        </p>
      </section>

      <section id="accounts">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          13. Account Responsibilities (If Implemented)
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          User accounts are not currently active. If introduced later, users will be responsible for
          maintaining credential confidentiality and accurate account information.
        </p>
      </section>

      <section id="termination">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          14. Suspension or Termination
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          We reserve the right to restrict access to users or automated clients that abuse website
          resources, violate these terms, or compromise platform security.
        </p>
      </section>

      <section id="liability">
        <h2 className="text-[20px] font-semibold text-[#102A43]">15. Limitation of Liability</h2>
        <p className="mt-2.5 text-[#64748B]">
          To the fullest extent permitted by applicable Indian law, Learning Space shall not be
          liable for indirect, incidental, or consequential damages resulting from use of or
          inability to access reference materials. Nothing in these terms excludes liability that
          cannot lawfully be excluded.
        </p>
      </section>

      <section id="indemnification">
        <h2 className="text-[20px] font-semibold text-[#102A43]">16. Indemnification</h2>
        <p className="mt-2.5 text-[#64748B]">
          Where legally appropriate, users agree to indemnify Learning Space against claims arising
          from their unlawful misuse of the platform or violation of third-party rights.
        </p>
      </section>

      <section id="changes">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          17. Changes to the Platform and Terms
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          We may update these Terms from time to time as features evolve. Continued use after
          updates constitutes acceptance of the revised Terms.
        </p>
      </section>

      <section id="governing-law">
        <h2 className="text-[20px] font-semibold text-[#102A43]">
          18. Governing Law and Jurisdiction in India
        </h2>
        <p className="mt-2.5 text-[#64748B]">
          These Terms are governed by the laws of India, subject to the jurisdiction of competent
          courts in <strong>{SITE_CONFIG.jurisdiction}</strong> (placeholder pending owner
          confirmation and legal review).
        </p>
      </section>

      <section id="contact">
        <h2 className="text-[20px] font-semibold text-[#102A43]">19. Contact Information</h2>
        <p className="mt-2.5 text-[#64748B]">
          Questions about these Terms may be directed to <strong>{SITE_CONFIG.supportEmail}</strong>{' '}
          or via{' '}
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
