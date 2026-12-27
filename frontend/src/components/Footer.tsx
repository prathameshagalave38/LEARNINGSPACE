import { navigateTo } from '../config/siteConfig'
import { reopenCookieSettings } from '../utils/cookieConsent'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {

  const exploreLinks = [
    { label: 'Home', path: '/', hash: 'home' },
    { label: 'Branches', path: '/', hash: 'branches' },
    { label: 'Study Materials', path: '/', hash: 'materials' },
    { label: 'Syllabus', path: '/', hash: 'experience' },
    { label: 'Previous Papers', path: '/', hash: 'recent-resources' },
  ]

  const resourceLinks = [
    { label: 'Study Notes', path: '/', hash: 'materials' },
    { label: 'Model Answer Papers', path: '/', hash: 'materials' },
    { label: 'Practical Manuals', path: '/', hash: 'materials' },
    { label: 'Assignments', path: '/', hash: 'materials' },
    { label: 'FAQ', path: '/faq' },
  ]

  const supportLinks = [
    { label: 'About Us', path: '/about' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Help Center', path: '/faq' },
    { label: 'Report an Issue', path: '/contact', hash: 'report-issue' },
    { label: 'Feedback', path: '/contact', hash: 'feedback' },
  ]

  const legalLinks = [
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms & Conditions', path: '/terms-and-conditions' },
    { label: 'Cookie Policy', path: '/cookie-policy' },
    { label: 'Disclaimer', path: '/disclaimer' },
    { label: 'Copyright & Content Policy', path: '/copyright-policy' },
  ]

  return (
    <footer className="border-t border-[#1E3A5F] bg-[#102A43] text-[#FFFFFF]">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                navigateTo('/')
              }}
              className="inline-block rounded-xl bg-[#FFFFFF] p-3 transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <img
                src="/assets/logo-full.png"
                alt="Learning Space – Learn Better. Grow Further."
                width={180}
                height={170}
                className="h-auto w-40 object-contain"
              />
            </a>
            <p className="mt-4 max-w-[300px] text-[14px] leading-[1.6] text-[#E0F2FE]/75">
              A clean, organized, and student-friendly educational resource platform for diploma
              engineering students.
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-semibold text-[#FFFFFF]">Explore</h3>
            <ul className="mt-3.5 space-y-2.5">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.hash ? `/#${item.hash}` : item.path}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo(item.path, item.hash)
                    }}
                    className="text-[14px] text-[#E0F2FE]/75 transition-colors hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-semibold text-[#FFFFFF]">Resources</h3>
            <ul className="mt-3.5 space-y-2.5">
              {resourceLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.hash ? `/#${item.hash}` : item.path}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo(item.path, item.hash)
                    }}
                    className="text-[14px] text-[#E0F2FE]/75 transition-colors hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Support */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-semibold text-[#FFFFFF]">Support</h3>
            <ul className="mt-3.5 space-y-2.5">
              {supportLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.hash ? `${item.path}#${item.hash}` : item.path}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo(item.path, item.hash)
                    }}
                    className="text-[14px] text-[#E0F2FE]/75 transition-colors hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-semibold text-[#FFFFFF]">Legal</h3>
            <ul className="mt-3.5 space-y-2.5">
              {legalLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo(item.path)
                    }}
                    className="text-[14px] text-[#E0F2FE]/75 transition-colors hover:text-[#FFFFFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => reopenCookieSettings()}
                  className="text-left text-[14px] text-[#38BDF8] transition-colors hover:text-[#FFFFFF]"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 border-t border-[#1E3A5F] pt-6 text-[13px] text-[#E0F2FE]/70">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p>© {CURRENT_YEAR} Learning Space. All rights reserved.</p>
            <p>
              Learning Space is an independent educational resource platform and is not officially
              affiliated with MSBTE or any government institution.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
