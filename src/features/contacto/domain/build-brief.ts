import type { ContactCopy } from '@/features/contacto/content/section'
import type { Brief, FormState } from '@/features/contacto/types'
import { getProfile, getProjectType, planReference, planSections, type PlanState } from '@/features/cotizador'
import type { Lang } from '@/shared/i18n/lang'
import { formatMessage, type MessageSection } from '@/shared/messages/format'

type Input = {
  form: FormState
  plan: PlanState
  attached: boolean
  lang: Lang
  copy: ContactCopy
}

export function buildBrief({ form, plan, attached, lang, copy }: Input): Brief {
  const labels = copy.brief
  const profile = getProfile(plan.profile, lang)
  const interest =
    form.interest === 'unsure' ? copy.unsure : getProjectType(form.interest, lang).name

  const myData = [`${labels.name}: ${form.name.trim()}`]
  if (form.company.trim()) myData.push(`${labels.company}: ${form.company.trim()}`)
  myData.push(`${labels.email}: ${form.email.trim()}`, `${labels.projectType}: ${interest}`)

  const sections: MessageSection[] = [
    { title: labels.about, lines: myData, list: true },
    { title: labels.idea, lines: [form.message.trim()] },
  ]

  if (attached) {
    sections.push(
      { title: `${labels.quoteHeader} (ref. ${planReference(plan)})`, lines: [] },
      ...planSections(plan, lang),
    )
  }

  const message = { intro: labels.greeting, sections, footer: labels.sentFrom }

  const subject = attached
    ? `${copy.subjectQuote} — ${getProjectType(plan.type, lang).name} (${profile.name})`
    : `${copy.subjectProject} — ${interest}`

  return {
    subject,
    whatsapp: formatMessage(message, 'whatsapp'),
    email: formatMessage(message, 'email'),
  }
}
