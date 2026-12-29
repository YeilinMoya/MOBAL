import type { RefObject } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import type { ContactCopy } from '@/features/contacto/content/section'
import type { Brief } from '@/features/contacto/types'
import {
  CONTACT_EMAIL,
  CONTACT_WHATSAPP_DISPLAY,
  mailtoHref,
  whatsappHref,
} from '@/shared/config/contact'
import { WhatsAppIcon } from '@/shared/ui/whatsapp-icon'

type Props = {
  copy: ContactCopy
  brief: Brief
  copyState: 'idle' | 'ok' | 'error'
  containerRef: RefObject<HTMLDivElement | null>
  onCopy: () => void
}

export function PreparedMessage({ copy, brief, copyState, containerRef, onCopy }: Props) {
  return (
<div
  ref={containerRef}
  aria-live="polite"
  className="animate-rise mt-6 rounded-2xl border-2 border-foreground bg-sun p-4 md:p-5"
>
  <div className="flex flex-wrap items-center justify-between gap-2">
    <p className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
      <Check aria-hidden className="size-4" />
      {copy.readyTitle}
    </p>
    <p className="text-xs font-semibold text-foreground/70">{copy.readyHint}</p>
  </div>

  <pre className="mt-3 max-h-64 overflow-y-auto rounded-xl border-2 border-foreground/15 bg-card p-3 text-xs leading-relaxed whitespace-pre-wrap text-foreground">
    {brief.whatsapp}
  </pre>

  <div className="mt-4 flex flex-wrap gap-2">
    <a
      href={whatsappHref(brief.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-colors hover:bg-foreground/90 focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-sun focus-visible:outline-none"
    >
      <WhatsAppIcon className="size-4 shrink-0 text-sun" />
      {copy.sendWhatsapp}
    </a>
    <a
      href={mailtoHref(brief.subject, brief.email)}
      className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sun focus-visible:outline-none"
    >
      <Mail aria-hidden className="size-4" />
      {copy.openMail}
    </a>
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-foreground bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-background focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
    >
      {copyState === 'ok' ? (
        <Check aria-hidden className="size-4 text-brand" />
      ) : (
        <Copy aria-hidden className="size-4" />
      )}
      {copyState === 'ok' ? copy.copied : copy.copySummary}
    </button>
  </div>

  <p className="mt-3 text-xs leading-relaxed text-foreground/75">
    {copy.sendHelp(CONTACT_WHATSAPP_DISPLAY, CONTACT_EMAIL)}
  </p>
  {copyState === 'error' ? (
    <p role="status" className="mt-2 text-xs font-semibold text-destructive">
      {copy.copyError}
    </p>
  ) : null}
</div>
  )
}
