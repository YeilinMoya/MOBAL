'use client'

import { Code2, Rocket, Target } from 'lucide-react'
import { Reveal } from '@/shared/ui/reveal'
import { useLanguage } from '@/shared/i18n/language-context'
import { MANIFESTO_COPY } from '@/features/inicio/content/manifesto'
import { cn } from '@/shared/ui/cn'

const TILES = [
  { icon: Target, tile: 'bg-sun text-foreground' },
  { icon: Code2, tile: 'bg-brand-soft text-brand' },
  { icon: Rocket, tile: 'bg-brand text-white' },
]

export function Manifesto() {
  const { lang } = useLanguage()
  const copy = MANIFESTO_COPY[lang]

  return (
    <section aria-labelledby="manifiesto-title" className="border-b-2 border-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <span className="inline-flex w-fit items-center rounded-full border-2 border-foreground bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground">
              {copy.badge}
            </span>
            <h2
              id="manifiesto-title"
              className="mt-5 max-w-xl font-display text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-balance"
            >
              {copy.titleBefore}
              <span className="text-brand">{copy.titleHighlight}</span>
              {copy.titleAfter}
            </h2>
          </Reveal>

          <div className="flex flex-col gap-3 lg:col-span-6">
            {copy.principles.map((principle, index) => {
              const { icon: Icon, tile } = TILES[index % TILES.length]
              return (
                <Reveal key={principle.label} delay={index * 80}>
                  <div className="flex items-start gap-4 rounded-2xl border-2 border-foreground bg-card p-5 transition-transform hover:-translate-y-0.5">
                    <span
                      className={cn(
                        'flex size-11 shrink-0 items-center justify-center rounded-xl border-2 border-foreground',
                        tile,
                      )}
                    >
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight">
                        {principle.label}
                      </h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                        {principle.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
