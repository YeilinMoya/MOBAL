'use client'

import { ArrowUpRight } from 'lucide-react'
import { AttachQuote } from '@/features/contacto/components/attach-quote'
import { InterestField } from '@/features/contacto/components/interest-field'
import { MessageField } from '@/features/contacto/components/message-field'
import { PreparedMessage } from '@/features/contacto/components/prepared-message'
import { TextField } from '@/features/contacto/components/text-field'
import type { ContactCopy } from '@/features/contacto/content/section'
import { useContactForm } from '@/features/contacto/hooks/use-contact-form'
import { getProjectTypes } from '@/features/cotizador'
import type { Lang } from '@/shared/i18n/lang'

export function ContactForm({ lang, copy }: { lang: Lang; copy: ContactCopy }) {
  const contact = useContactForm(lang, copy)
  const { form, errors, updateField } = contact

  return (
      <form
        onSubmit={contact.onSubmit}
        noValidate
        className="sticker rounded-3xl bg-card p-5 md:p-8"
      >
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-2xl font-bold tracking-tight">
            {copy.formTitle}
          </h3>
          <span className="text-xs font-semibold text-muted-foreground">
            {copy.requiredNote}
          </span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <TextField
            field="name"
            label={copy.fieldName}
            value={form.name}
            placeholder={copy.phName}
            autoComplete="name"
            error={errors.name ? copy.errors.name : undefined}
            onChange={(value) => updateField('name', value)}
          />
          <TextField
            field="email"
            type="email"
            label={copy.fieldEmail}
            value={form.email}
            placeholder={copy.phEmail}
            autoComplete="email"
            error={errors.email ? copy.errors.email : undefined}
            onChange={(value) => updateField('email', value)}
          />
          <TextField
            field="company"
            label={copy.fieldCompany}
            value={form.company}
            placeholder={copy.phCompany}
            autoComplete="organization"
            onChange={(value) => updateField('company', value)}
          />
          <InterestField
            label={copy.fieldInterest}
            unsureLabel={copy.unsure}
            value={form.interest}
            options={getProjectTypes(lang)}
            onChange={(value) => updateField('interest', value)}
          />
        </div>

        <MessageField
          label={copy.fieldMessage}
          value={form.message}
          placeholder={copy.phMessage}
          hint={copy.messageHint}
          error={errors.message ? copy.errors.message : undefined}
          onChange={(value) => updateField('message', value)}
        />

        <AttachQuote
          lang={lang}
          copy={copy}
          plan={contact.plan}
          attached={contact.attached}
          onChange={contact.setAttached}
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">{copy.reviewNote}</p>
          <button
            type="submit"
            className="sticker-sm sticker-hover inline-flex h-12 items-center gap-2 rounded-2xl bg-brand px-5 text-sm font-bold text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none"
          >
            {copy.prepareCta}
            <ArrowUpRight aria-hidden className="size-4" />
          </button>
        </div>

        {contact.brief ? (
          <PreparedMessage
            copy={copy}
            brief={contact.brief}
            copyState={contact.copyState}
            containerRef={contact.preparedRef}
            onCopy={contact.copyBrief}
          />
        ) : null}
      </form>
  )
}
