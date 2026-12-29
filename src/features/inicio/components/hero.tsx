'use client'

import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/shared/i18n/language-context'
import { MobalSunMark } from '@/shared/ui/logo'
import { HeroStage } from '@/features/inicio/components/hero-stage'
import { HERO_COPY } from '@/features/inicio/content/hero'

export function Hero() {
  const { lang } = useLanguage()
  const copy = HERO_COPY[lang]
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b-2 border-foreground bg-brand text-white"
    >
      <div aria-hidden className="bg-dots-light pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-5 pt-12 pb-10 md:px-8 md:pt-16 md:pb-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white">
              <MobalSunMark className="size-4" />
              {copy.pill}
            </p>

            <h1
              id="hero-title"
              className="mt-6 font-display text-[clamp(3rem,7.4vw,6.2rem)] leading-[0.92] font-extrabold tracking-[-0.035em] text-balance"
            >
              {copy.titleBefore}
              <span className="inline-block -rotate-2 rounded-2xl border-2 border-foreground bg-sun px-3 pb-1 text-foreground shadow-[5px_5px_0_0_var(--foreground)]">
                {copy.titleHighlight}
              </span>
              {copy.titleAfter}
            </h1>

            <p className="mt-7 max-w-lg text-base leading-relaxed text-white/85 md:text-lg">
              {copy.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#cotizador"
                className="sticker sticker-hover inline-flex h-12 items-center gap-2 rounded-2xl bg-sun px-6 font-display text-base font-bold text-foreground focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand focus-visible:outline-none"
              >
                {copy.ctaQuote}
                <ArrowDown aria-hidden className="size-4" />
              </a>
              <a
                href="#proyectos"
                className="inline-flex h-12 items-center gap-2 rounded-2xl border-2 border-white/60 px-5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
              >
                {copy.ctaProjects}
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>

            <p className="mt-5 text-sm text-white/70">{copy.note}</p>
          </div>

          <HeroStage />
        </div>

        <ul className="mt-10 flex flex-wrap gap-2 border-t-2 border-white/20 pt-6 md:mt-12">
          {copy.pills.map((pill) => (
            <li
              key={pill}
              className="rounded-full border-2 border-white/25 px-4 py-1.5 text-sm font-semibold text-white/90"
            >
              {pill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
