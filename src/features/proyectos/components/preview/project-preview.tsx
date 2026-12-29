'use client'

import { SalesMock } from '@/features/proyectos/components/preview/sales-mock'
import { ReservationsMock } from '@/features/proyectos/components/preview/reservations-mock'
import { ServicesMock } from '@/features/proyectos/components/preview/services-mock'
import { FlowMock } from '@/features/proyectos/components/preview/flow-mock'
import { PREVIEW_COPY, type PreviewCopy } from '@/features/proyectos/content/previews'
import type { ProjectPreviewKind } from '@/features/proyectos/types'
import { useLanguage } from '@/shared/i18n/language-context'
import { cn } from '@/shared/ui/cn'

function MockByKind({ kind, copy }: { kind: ProjectPreviewKind; copy: PreviewCopy }) {
  switch (kind) {
    case 'sales':
      return <SalesMock copy={copy.sales} />
    case 'reservations':
      return <ReservationsMock copy={copy.reservations} />
    case 'services':
      return <ServicesMock copy={copy.services} />
    case 'flow':
      return <FlowMock copy={copy.flow} />
  }
}

export function ProjectPreview({
  kind,
  className,
}: {
  kind: ProjectPreviewKind
  className?: string
}) {
  const { lang } = useLanguage()

  return (
    <div className={cn('flex h-full w-full items-center justify-center overflow-hidden p-4', className)}>
      <div
        aria-hidden
        className="w-full max-w-sm overflow-hidden rounded-2xl border-2 border-foreground bg-card shadow-[3px_3px_0_0_var(--foreground)]"
      >
        <div className="flex items-center gap-1.5 border-b-2 border-foreground/10 px-3 py-2">
          <span className="size-2 rounded-full bg-foreground/20" />
          <span className="size-2 rounded-full bg-foreground/20" />
          <span className="size-2 rounded-full bg-foreground/20" />
          <span className="ml-2 h-1.5 w-16 rounded-full bg-foreground/10" />
        </div>
        <div className="p-3">
          <MockByKind kind={kind} copy={PREVIEW_COPY[lang]} />
        </div>
      </div>
    </div>
  )
}
