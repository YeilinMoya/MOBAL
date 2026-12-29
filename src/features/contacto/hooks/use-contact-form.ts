'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { ContactCopy } from '@/features/contacto/content/section'
import { buildBrief } from '@/features/contacto/domain/build-brief'
import { validateContact } from '@/features/contacto/domain/validate'
import { useCopyToClipboard } from '@/features/contacto/hooks/use-copy-to-clipboard'
import type { Brief, FormErrors, FormState } from '@/features/contacto/types'
import { usePlan } from '@/features/cotizador'
import type { Lang } from '@/shared/i18n/lang'

export function useContactForm(lang: Lang, copy: ContactCopy) {
  const { plan, attached, setAttached } = usePlan()
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    interest: plan.type,
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [brief, setBrief] = useState<Brief | null>(null)
  const { copyState, copyText, resetCopy } = useCopyToClipboard()
  const preparedRef = useRef<HTMLDivElement>(null)
  const previousAttached = useRef(attached)

  useEffect(() => {
    if (attached && !previousAttached.current) {
      setForm((previous) => ({
        ...previous,
        interest: plan.type,
        message: previous.message.trim() ? previous.message : copy.defaultMessage,
      }))
      setBrief(null)
    }
    previousAttached.current = attached
  }, [attached, plan.type, copy.defaultMessage])

  useEffect(() => {
    setBrief(null)
    resetCopy()
  }, [lang])

  useEffect(() => {
    if (brief) preparedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [brief])

  const updateField = <Key extends keyof FormState>(key: Key, value: FormState[Key]) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    setBrief(null)
    resetCopy()
    if (key === 'name' || key === 'email' || key === 'message') {
      setErrors((previous) => ({ ...previous, [key]: undefined }))
    }
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateContact(form)
    setErrors(nextErrors)

    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus()
      return
    }

    setBrief(buildBrief({ form, plan, attached, lang, copy }))
    resetCopy()
  }

  return {
    plan,
    attached,
    setAttached,
    form,
    errors,
    brief,
    copyState,
    preparedRef,
    updateField,
    onSubmit,
    copyBrief: () => (brief ? copyText(brief.whatsapp) : undefined),
  }
}
