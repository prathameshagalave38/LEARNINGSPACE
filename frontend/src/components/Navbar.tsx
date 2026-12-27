import { Button } from '@astryxdesign/core/Button'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navigateTo } from '../config/siteConfig'
import { NAV_LINKS } from '../data/landingData'

interface NavbarProps {
  currentPath: string
  activeSection: string
  onAuthNotice: (action: 'Login' | 'Sign Up') => void
}

export function Navbar({ currentPath, activeSection, onAuthNotice }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (href: string, label: string) => {
    setMobileOpen(false)
    if (label === 'About Us') {
      navigateTo('/about')
      return
    }
    const hash = href.startsWith('#') ? href.slice(1) : undefined
    navigateTo('/', hash)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault()
            navigateTo('/')
          }}
          className="flex items-center gap-2.5 text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md"
        >
          <img
            src="/assets/logo-mark.png"
            alt=""
            width={38}
            height={38}
            className="h-9 w-9 shrink-0 rounded-full object-contain"
          />
          <span className="text-[17px] font-semibold tracking-tight text-[#102A43]">
            Learning Space
          </span>
        </a>

        {/* Center: Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.label === 'About Us'
                ? currentPath === '/about'
                : currentPath === '/' && activeSection === item.href.slice(1)
            return (
              <a
                key={item.href}
                href={item.label === 'About Us' ? '/about' : `/${item.href}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.href, item.label)
                }}
                className={`rounded-md px-3 py-2 text-[14px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  isActive
                    ? 'bg-[#E0F2FE] text-[#102A43]'
                    : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#102A43]'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Right: Quiet Login + Primary Sign Up */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => onAuthNotice('Login')}
            className="rounded-lg px-3 py-2 text-[14px] font-medium text-[#102A43] transition-colors hover:text-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => onAuthNotice('Sign Up')}
            className="inline-flex h-9 items-center justify-center rounded-lg bg-[#2563EB] px-4 text-[14px] font-medium text-[#FFFFFF] transition-[background-color,transform] duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            Sign Up
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#102A43] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] lg:hidden"
        >
          {mobileOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E8F0] bg-[#FFFFFF] px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.label === 'About Us'
                  ? currentPath === '/about'
                  : currentPath === '/' && activeSection === item.href.slice(1)
              return (
                <a
                  key={item.href}
                  href={item.label === 'About Us' ? '/about' : `/${item.href}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.href, item.label)
                  }}
                  className={`rounded-md px-3 py-2.5 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E0F2FE] text-[#102A43]'
                      : 'text-[#172033] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>
          <div className="mt-4 flex items-center gap-3 border-t border-[#E2E8F0] pt-4">
            <Button
              label="Login"
              variant="secondary"
              size="sm"
              width="100%"
              onClick={() => {
                setMobileOpen(false)
                onAuthNotice('Login')
              }}
            />
            <Button
              label="Sign Up"
              variant="primary"
              size="sm"
              width="100%"
              onClick={() => {
                setMobileOpen(false)
                onAuthNotice('Sign Up')
              }}
            />
          </div>
        </div>
      )}
    </header>
  )
}
