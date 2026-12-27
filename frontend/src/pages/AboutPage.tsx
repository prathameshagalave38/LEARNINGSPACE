import { LegalLayout, type TocItem } from '../components/LegalLayout'
import { navigateTo, SITE_CONFIG } from '../config/siteConfig'

const TOC: TocItem[] = [
  { id: 'what-is-learning-space', label: 'What Learning Space Is' },
  { id: 'why-created', label: 'Why It Was Created' },
  { id: 'who-can-use', label: 'Who Can Use It' },
  { id: 'resource-types', label: 'Types of Resources' },
  { id: 'independent-status', label: 'Independent Status & MSBTE' },
  { id: 'accuracy-commitment', label: 'Accuracy & Accessibility' },
]

export function AboutPage() {
  return (
    <LegalLayout
      title="About Learning Space"
      subtitle="Learn Better. Grow Further. An independent educational resource platform built to help diploma engineering students organize and access study materials."
      breadcrumb="About Us"
      toc={TOC}
    >
      <div className="rounded-xl border border-[#2563EB]/25 bg-[#E0F2FE]/60 p-5 text-[#102A43]">
        <p className="text-[14px] font-semibold">Independent Platform Disclosure</p>
        <p className="mt-1.5 text-[14px] leading-[1.6]">
          Learning Space is an independent educational resource platform and is not officially
          affiliated with, endorsed by, or operated by MSBTE or any government institution.
        </p>
      </div>

      <section id="what-is-learning-space">
        <h2 className="text-[22px] font-semibold text-[#102A43]">1. What Learning Space Is</h2>
        <p className="mt-3 text-[#64748B]">
          Learning Space is a web-based educational resource directory designed primarily for
          diploma engineering students. Its goal is to bring scattered study materials together in
          a structured hierarchy—organized by Engineering Branch, Curriculum Scheme, Semester,
          Subject, and Resource Category—so students spend less time searching and more time
          studying.
        </p>
      </section>

      <section id="why-created">
        <h2 className="text-[22px] font-semibold text-[#102A43]">2. Why the Platform Was Created</h2>
        <p className="mt-3 text-[#64748B]">
          Diploma students frequently rely on messaging groups, scattered cloud folders, and
          inconsistent websites to find previous year question papers, model answer papers, and
          subject notes. This often leads to confusion between curriculum schemes (such as K-Scheme
          and I-Scheme), broken links, and poor readability on mobile phones. Learning Space was
          initiated to solve these everyday discovery problems with a calm, structured interface.
        </p>
      </section>

      <section id="who-can-use">
        <h2 className="text-[22px] font-semibold text-[#102A43]">3. Who Can Use It</h2>
        <p className="mt-3 text-[#64748B]">
          The platform is designed for diploma engineering students—especially students following
          the Maharashtra State Board of Technical Education (MSBTE) curriculum—as well as
          learners, educators, and anyone seeking organized engineering reference materials. Public
          resource discovery is intended to work without requiring an account.
        </p>
      </section>

      <section id="resource-types">
        <h2 className="text-[22px] font-semibold text-[#102A43]">4. Types of Resources</h2>
        <p className="mt-3 text-[#64748B]">
          Depending on subject availability, Learning Space is structured to organize:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[#64748B]">
          <li>Subject-wise study notes and unit summaries</li>
          <li>Curriculum and syllabus references (K-Scheme and I-Scheme)</li>
          <li>Previous year question papers (Winter and Summer examination sessions)</li>
          <li>Model answer papers and marking-scheme references</li>
          <li>Practical manuals, assignments, and supplementary study materials</li>
        </ul>
        <p className="mt-3 text-[14px] text-[#64748B]">
          Note: Not every resource is created by Learning Space, and availability, file formats, and
          storage locations (such as external Google Drive links or platform-managed storage) may
          vary across subjects.
        </p>
      </section>

      <section id="independent-status">
        <h2 className="text-[22px] font-semibold text-[#102A43]">
          5. Independent Status &amp; MSBTE Curriculum References
        </h2>
        <p className="mt-3 text-[#64748B]">
          {SITE_CONFIG.brandName} references MSBTE branch names, scheme names, subject codes, and
          publicly available academic structures strictly for educational identification and
          organization. We do not represent MSBTE, the Government of Maharashtra, or any
          educational board, and students should always verify official examination circulars,
          timetables, and syllabus updates directly on official MSBTE portals.
        </p>
      </section>

      <section id="accuracy-commitment">
        <h2 className="text-[22px] font-semibold text-[#102A43]">
          6. Commitment to Transparency &amp; Corrections
        </h2>
        <p className="mt-3 text-[#64748B]">
          We do not claim that every listed resource is officially endorsed or error-free. If you
          spot a mislabeled scheme, broken link, or copyright concern, please reach out via our{' '}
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
          or{' '}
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
          page.
        </p>
      </section>
    </LegalLayout>
  )
}
