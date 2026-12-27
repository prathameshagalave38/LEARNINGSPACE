interface FooterProps {
  onPlaceholderClick: (label: string) => void
}

export function Footer({ onPlaceholderClick }: FooterProps) {
  const currentYear = new Date().getFullYear()

  const exploreLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Branches', href: '#branches' },
    { label: 'Study Materials', href: '#materials' },
    { label: 'Syllabus', href: '#experience' },
    { label: 'Previous Papers', href: '#recent-resources' },
  ]

  const resourceLinks = [
    { label: 'Study Notes', href: '#materials' },
    { label: 'Model Answer Papers', href: '#materials' },
    { label: 'Practical Manuals', href: '#materials' },
    { label: 'Assignments', href: '#materials' },
    { label: 'FAQ', href: '#faq' },
  ]

  const supportLinks = ['About Us', 'Contact Us', 'Help Center', 'Report an Issue', 'Feedback']
  const legalLinks = [
    'Privacy Policy',
    'Terms & Conditions',
    'Cookie Policy',
    'Disclaimer',
    'Copyright & Content Policy',
  ]

  return (
    <footer className="border-t border-[#1E3A5F] bg-[#102A43] text-[#FFFFFF]">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFFFFF]/10 text-[#38BDF8]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" />
                  <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13Z" />
                </svg>
              </span>
              <span className="text-[18px] font-semibold tracking-tight">Learning Space</span>
            </div>
            <p className="mt-3 text-[14px] font-medium text-[#38BDF8]">
              Learn Better. Grow Further.
            </p>
            <p className="mt-2.5 max-w-[300px] text-[14px] leading-[1.6] text-[#E0F2FE]/75">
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
                    href={item.href}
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
                    href={item.href}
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
              {supportLinks.map((label) => (
                <li key={label}>
                  {label === 'About Us' ? (
                    <a
                      href="#why-choose"
                      className="text-[14px] text-[#E0F2FE]/75 transition-colors hover:text-[#FFFFFF]"
                    >
                      {label}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onPlaceholderClick(label)}
                      className="text-left text-[14px] text-[#E0F2FE]/75 transition-colors hover:text-[#FFFFFF]"
                    >
                      {label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-semibold text-[#FFFFFF]">Legal</h3>
            <ul className="mt-3.5 space-y-2.5">
              {legalLinks.map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onPlaceholderClick(label)}
                    className="text-left text-[14px] text-[#E0F2FE]/75 transition-colors hover:text-[#FFFFFF]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 border-t border-[#1E3A5F] pt-6 text-[13px] text-[#E0F2FE]/70">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p>© {currentYear} Learning Space. All rights reserved.</p>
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
