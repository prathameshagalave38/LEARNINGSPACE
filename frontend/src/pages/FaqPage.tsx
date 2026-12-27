import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { LegalLayout } from '../components/LegalLayout'
import { navigateTo } from '../config/siteConfig'

const FULL_FAQS = [
  {
    id: 'faq-what',
    question: 'What is Learning Space?',
    answer:
      'Learning Space is an independent educational resource platform designed to organize diploma engineering study materials—such as notes, syllabus references, previous year question papers, model answers, and practical manuals—in one structured web directory.',
  },
  {
    id: 'faq-official',
    question: 'Is Learning Space an official MSBTE website?',
    answer:
      'No. Learning Space is not an official MSBTE website, not an official Maharashtra State Board of Technical Education portal, and not a government website.',
  },
  {
    id: 'faq-affiliated',
    question: 'Is Learning Space affiliated with MSBTE?',
    answer:
      'No. Learning Space is independently developed and is not affiliated with, endorsed by, sponsored by, or operated by MSBTE or any government institution. Curriculum names, schemes (such as K-Scheme and I-Scheme), and subject codes are referenced solely for educational organization.',
  },
  {
    id: 'faq-who',
    question: 'Who can use the website?',
    answer:
      'Diploma engineering students—especially students following MSBTE curricula—as well as teachers and self-learners seeking organized engineering study references.',
  },
  {
    id: 'faq-account',
    question: 'Do I need an account to use Learning Space?',
    answer:
      'No. Public study material discovery is intended to work without an account, and user registration or login is not currently active on this build. Optional accounts (for features like bookmarks or saved subjects) are planned for a future phase.',
  },
  {
    id: 'faq-free',
    question: 'Are study materials free?',
    answer:
      'Publicly listed study materials on Learning Space are intended to be accessible free of charge for personal academic preparation. If any optional features are introduced in the future, they will be clearly labeled.',
  },
  {
    id: 'faq-sources',
    question: 'Where do study materials come from?',
    answer:
      'Materials may come from different sources, including original notes created for Learning Space, third-party educational materials, publicly accessible academic resources, and external Google Drive documents.',
  },
  {
    id: 'faq-created',
    question: 'Are all notes created by Learning Space?',
    answer:
      'No. While some notes may be created specifically for Learning Space, other materials originate from external or third-party educational sources. Ownership and attribution remain with their respective creators or authorities.',
  },
  {
    id: 'faq-verified',
    question: 'Are all resources verified?',
    answer:
      'No. We do not claim that every document is officially verified, approved, or error-free. Students should cross-check critical academic dates, syllabus revisions, and circulars with official MSBTE publications.',
  },
  {
    id: 'faq-incorrect',
    question: 'How can students report incorrect content?',
    answer:
      'You can flag mislabeled schemes, wrong subject codes, outdated files, or broken links using the Contact Us page.',
  },
  {
    id: 'faq-copyright',
    question: 'How can users report copyright concerns?',
    answer:
      'Rights holders or authorized representatives can submit a structured takedown or review request as described on our Copyright & Content Removal Policy page.',
  },
  {
    id: 'faq-gdrive',
    question: 'Why do some links open Google Drive?',
    answer:
      'Learning Space uses a hybrid storage approach where collected academic PDFs may be hosted on or linked via Google Drive, while platform-managed notes may use separate cloud object storage. Formats and delivery methods may vary by resource.',
  },
  {
    id: 'faq-download',
    question: 'Can students download materials?',
    answer:
      'Where a resource is published and accessible, students will be able to view or download it across mobile and desktop browsers. On this current landing-page build, only sample previews are displayed while the full catalog integration is being prepared.',
  },
  {
    id: 'faq-results',
    question: 'Does Learning Space guarantee examination results?',
    answer:
      'No. Learning Space provides study materials for reference and preparation only and does not guarantee examination marks, passing results, admissions, or employment.',
  },
  {
    id: 'faq-contact',
    question: 'How can users contact the team?',
    answer:
      'Visit the Contact Us page to view topic-specific contact placeholders and format an inquiry or issue report.',
  },
] as const

export function FaqPage() {
  const [openId, setOpenId] = useState<string>(FULL_FAQS[0].id)

  return (
    <LegalLayout
      title="Frequently Asked Questions"
      subtitle="Clear, transparent answers about Learning Space, its independent status, material sources, and reporting workflows."
      breadcrumb="FAQ"
    >
      <div className="divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]">
        {FULL_FAQS.map((item) => {
          const isOpen = openId === item.id
          return (
            <div key={item.id}>
              <h2>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-body`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16px] font-medium text-[#102A43] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.5}
                    className={`shrink-0 text-[#64748B] transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#2563EB]' : ''
                    }`}
                  />
                </button>
              </h2>
              {isOpen && (
                <div id={`${item.id}-body`} className="px-5 pb-5 text-[15px] leading-[1.65] text-[#64748B]">
                  {item.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-[14px] text-[#64748B]">
        Still have a question or need to report an issue? Visit{' '}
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
        or read our{' '}
        <a
          href="/disclaimer"
          onClick={(e) => {
            e.preventDefault()
            navigateTo('/disclaimer')
          }}
          className="font-medium text-[#2563EB] hover:underline"
        >
          Disclaimer
        </a>
        .
      </div>
    </LegalLayout>
  )
}
