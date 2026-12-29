import { ArrowUpRight, Mail } from 'lucide-react'
import type { ContactCopy } from '@/features/contacto/content/section'
import { CONTACT_EMAIL, CONTACT_WHATSAPP_DISPLAY, whatsappHref } from '@/shared/config/contact'
import { WhatsAppIcon } from '@/shared/ui/whatsapp-icon'

export function ContactLinks({ copy }: { copy: ContactCopy }) {
  return (
<div className="flex flex-col gap-3">
  <a
    href={whatsappHref(copy.directMessage)}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center gap-4 rounded-2xl border-2 border-foreground bg-card p-4 transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
  >
    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border-2 border-foreground bg-sun text-foreground">
      <WhatsAppIcon className="size-6" />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-xs font-bold text-brand">
        {copy.whatsappLabel}
      </span>
      <span className="mt-0.5 block font-display text-xl font-bold tracking-tight text-foreground">
        {CONTACT_WHATSAPP_DISPLAY}
      </span>
    </span>
    <ArrowUpRight
      aria-hidden
      className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
    />
  </a>
  <a
    href={`mailto:${CONTACT_EMAIL}`}
    className="group flex items-center gap-4 rounded-2xl border-2 border-foreground bg-card p-4 transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
  >
    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border-2 border-foreground bg-brand-soft text-brand">
      <Mail aria-hidden className="size-5" />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-xs font-bold text-brand">{copy.emailLabel}</span>
      <span className="mt-0.5 block font-display text-xl font-bold tracking-tight break-all text-foreground">
        {CONTACT_EMAIL}
      </span>
    </span>
    <ArrowUpRight
      aria-hidden
      className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
    />
  </a>
</div>
  )
}
