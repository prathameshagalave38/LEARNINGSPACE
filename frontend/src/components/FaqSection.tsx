import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { FAQ_ITEMS } from '../data/landingData'

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="faq"
      className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-[30px] font-semibold tracking-tight text-[#102A43] sm:text-[36px]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#64748B]">
            Clear answers about how Learning Space works and what resources it provides.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id
            const panelId = `${item.id}-panel`
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left text-[16px] font-medium text-[#102A43] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB] sm:px-6"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.5}
                      className={`shrink-0 text-[#64748B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#2563EB]' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 pb-5 text-[15px] leading-[1.65] text-[#64748B] sm:px-6"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
