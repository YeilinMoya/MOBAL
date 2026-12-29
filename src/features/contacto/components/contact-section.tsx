'use client'

import { ContactForm } from '@/features/contacto/components/contact-form'
import { ContactLinks } from '@/features/contacto/components/contact-links'
import { InfoCard } from '@/features/contacto/components/info-card'
import { CONTACT_COPY } from '@/features/contacto/content/section'
import { useLanguage } from '@/shared/i18n/language-context'
import { Reveal } from '@/shared/ui/reveal'
import { SectionHeading } from '@/shared/ui/section-heading'

export function ContactSection() {
  const { lang } = useLanguage()
  const copy = CONTACT_COPY[lang]

  return (
    <section id="contacto" aria-label={copy.sectionAria} className="border-b-2 border-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                index="05"
                label={copy.label}
                title={copy.title}
                description={copy.description}
              />
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-10 flex flex-col gap-6">
                <ContactLinks copy={copy} />
                <InfoCard title={copy.tellTitle} text={copy.tellText} />
                <InfoCard title={copy.receiveTitle} text={copy.receiveText} />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <ContactForm lang={lang} copy={copy} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
