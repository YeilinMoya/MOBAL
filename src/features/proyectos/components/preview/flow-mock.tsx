import { Check } from 'lucide-react'
import type { PreviewCopy } from '@/features/proyectos/content/previews'
import { cn } from '@/shared/ui/cn'

export function FlowMock({ copy }: { copy: PreviewCopy['flow'] }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold">{copy.title}</p>
        <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-semibold text-brand">
          {copy.badge}
        </span>
      </div>
      <ol className="mt-2 space-y-1.5">
        {copy.steps.map((step, index) => (
          <li key={step.label} className="flex items-center gap-2">
            <span
              className={cn(
                'flex size-4 shrink-0 items-center justify-center rounded-full',
                index < 3
                  ? 'bg-brand text-white'
                  : 'border-2 border-dashed border-foreground/25 text-muted-foreground',
              )}
            >
              {index < 3 ? <Check className="size-2.5" /> : null}
            </span>
            <span className="flex-1 text-[10px] text-foreground">{step.label}</span>
            <span className="text-[9px] font-semibold text-muted-foreground">{step.tag}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
