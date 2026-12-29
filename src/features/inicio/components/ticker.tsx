'use client'

import { useLanguage } from '@/shared/i18n/language-context'
import { TICKER_ITEMS } from '@/features/inicio/content/ticker'

export function Ticker() {
  const { lang } = useLanguage()
  const items = TICKER_ITEMS[lang]

  return (
    <div className="marquee-group overflow-hidden border-b-2 border-foreground bg-sun py-3 text-foreground">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span
                key={item}
                className="flex items-center gap-5 px-5 font-display text-lg font-bold tracking-tight uppercase md:text-xl"
              >
                {item}
                <span aria-hidden className="inline-block size-2.5 rotate-45 bg-brand" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
