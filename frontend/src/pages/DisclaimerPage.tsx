import { LegalLayout, type TocItem } from '../components/LegalLayout'
import { navigateTo, SITE_CONFIG } from '../config/siteConfig'

const TOC: TocItem[] = [
  { id: 'independent-platform', label: 'A. Independent Educational Platform' },
  { id: 'no-affiliation', label: 'B. No Official Affiliation' },
  { id: 'educational-purpose', label: 'C. Educational Purpose' },
  { id: 'accuracy-updates', label: 'D. Accuracy & Updates' },
  { id: 'third-party-materials', label: 'E. Third-Party Materials' },
  { id: 'copyright-trademarks', label: 'F. Copyright & Trademarks' },
  { id: 'external-links', label: 'G. External Links' },
  { id: 'no-guarantee', label: 'H. No Guarantee of Results' },
  { id: 'availability', label: 'I. Availability' },
  { id: 'limitation-liability', label: 'J. Limitation of Liability' },
  { id: 'contact-corrections', label: 'K. Contact & Corrections' },
]

export function DisclaimerPage() {
  return (
    <LegalLayout
      title="Disclaimer"
      subtitle="Important disclosures regarding Learning Space’s independent status, curriculum references, third-party links, and academic limitations."
      breadcrumb="Disclaimer"
      toc={TOC}
    >
      <div className="rounded-xl border border-[#2563EB]/25 bg-[#E0F2FE]/60 p-5 text-[#102A43]">
        <p className="text-[14px] font-semibold">Mandatory Non-Affiliation Notice</p>
        <p className="mt-1.5 text-[14px] leading-[1.6]">{SITE_CONFIG.independenceDisclosure}</p>
      </div>

      <section id="independent-platform">
        <h2 className="text-[20px] font-semibold text-[#102A43]">A. Independent Educational Platform</h2>
        <p className="mt-2.5 text-[#64748B]">
          Learning Space is not the official website of the Maharashtra State Board of Technical
          Education (MSBTE), the Government of Maharashtra, or any other government or statutory
          educational authority. It is an independently developed and operated educational resource
          platform.
        </p>
      </section>

      <section id="no-affiliation">
        <h2 className="text-[20px] font-semibold text-[#102A43]">B. No Official Affiliation</h2>
        <p className="mt-2.5 text-[#64748B]">
          Any references to MSBTE, K-Scheme, I-Scheme, engineering branch names, semester structures,
          subject names, or subject codes are used strictly for identification, academic
          categorization, and student reference purposes. They do not imply endorsement, sponsorship,
          or official authorization.
        </p>
      </section>

      <section id="educational-purpose">
        <h2 className="text-[20px] font-semibold text-[#102A43]">C. Educational Purpose</h2>
        <p className="mt-2.5 text-[#64748B]">
          All materials organized or linked on Learning Space are intended solely to support personal
          learning, revision, and academic preparation.
        </p>
      </section>

      <section id="accuracy-updates">
        <h2 className="text-[20px] font-semibold text-[#102A43]">D. Accuracy and Updates</h2>
        <p className="mt-2.5 text-[#64748B]">
          Curricula, syllabi, examination patterns, and academic schedules change over time.
          Learning Space does not warrant that all materials are complete, current, or free from
          typographical or scanning errors. Students must verify official examination notices,
          timetables, circulars, and syllabus updates through official institutional or board
          portals.
        </p>
      </section>

      <section id="third-party-materials">
        <h2 className="text-[20px] font-semibold text-[#102A43]">E. Third-Party Materials</h2>
        <p className="mt-2.5 text-[#64748B]">
          Resources accessible through Learning Space may originate from third-party creators,
          educators, institutions, or publicly accessible repositories. Learning Space does not
          automatically claim ownership of third-party materials.
        </p>
      </section>

      <section id="copyright-trademarks">
        <h2 className="text-[20px] font-semibold text-[#102A43]">F. Copyright and Trademarks</h2>
        <p className="mt-2.5 text-[#64748B]">
          All trademarks, board names, and copyrighted works remain the property of their respective
          owners. A link or educational label on this site does not alter third-party intellectual
          property rights.
        </p>
      </section>

      <section id="external-links">
        <h2 className="text-[20px] font-semibold text-[#102A43]">G. External Links</h2>
        <p className="mt-2.5 text-[#64748B]">
          Some study materials may open in or be retrieved from external services such as Google
          Drive or other third-party websites. Learning Space does not control the uptime, security,
          or privacy practices of external providers.
        </p>
      </section>

      <section id="no-guarantee">
        <h2 className="text-[20px] font-semibold text-[#102A43]">H. No Guarantee of Results</h2>
        <p className="mt-2.5 text-[#64748B]">
          Using Learning Space does not guarantee examination marks, passing grades, academic
          admissions, placements, or career outcomes.
        </p>
      </section>

      <section id="availability">
        <h2 className="text-[20px] font-semibold text-[#102A43]">I. Availability</h2>
        <p className="mt-2.5 text-[#64748B]">
          Resource availability, file formats, and storage methods may change, and individual pages
          or files may be updated, moved, or temporarily unavailable during maintenance.
        </p>
      </section>

      <section id="limitation-liability">
        <h2 className="text-[20px] font-semibold text-[#102A43]">J. Limitation of Liability</h2>
        <p className="mt-2.5 text-[#64748B]">
          To the extent permitted by applicable Indian law, Learning Space shall not be liable for
          indirect or consequential losses arising from reliance on reference materials or external
          link interruptions. Nothing in this disclaimer limits any liability that cannot lawfully
          be excluded under applicable law. *(Note: Specific liability clauses should be reviewed by
          qualified legal counsel prior to commercial operation.)*
        </p>
      </section>

      <section id="contact-corrections">
        <h2 className="text-[20px] font-semibold text-[#102A43]">K. Contact and Corrections</h2>
        <p className="mt-2.5 text-[#64748B]">
          To report incorrect academic information, broken links, or ownership concerns, please
          visit{' '}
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
          or our{' '}
          <a
            href="/copyright-policy"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('/copyright-policy')
            }}
            className="font-medium text-[#2563EB] hover:underline"
          >
            Copyright &amp; Content Removal Policy
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  )
}
