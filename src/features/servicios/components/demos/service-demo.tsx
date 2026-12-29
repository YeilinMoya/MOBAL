'use client'

import { AppDemo } from '@/features/servicios/components/demos/app-demo'
import { AutomationDemo } from '@/features/servicios/components/demos/automation-demo'
import { SoftwareDemo } from '@/features/servicios/components/demos/software-demo'
import { WebDemo } from '@/features/servicios/components/demos/web-demo'
import { DEMO_COPY } from '@/features/servicios/content/demos'
import type { ServiceId } from '@/features/servicios/types'
import { useLanguage } from '@/shared/i18n/language-context'

export function ServiceDemo({ serviceId }: { serviceId: ServiceId }) {
  const { lang } = useLanguage()
  const copy = DEMO_COPY[lang]

  switch (serviceId) {
    case 'web':
      return <WebDemo key={lang} copy={copy.web} />
    case 'apps':
      return <AppDemo key={lang} copy={copy.app} />
    case 'software':
      return <SoftwareDemo key={lang} copy={copy.software} />
    case 'automation':
      return <AutomationDemo key={lang} copy={copy.automation} />
  }
}
