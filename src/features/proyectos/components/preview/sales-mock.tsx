import type { PreviewCopy } from '@/features/proyectos/content/previews'
import { cn } from '@/shared/ui/cn'

export function SalesMock({ copy }: { copy: PreviewCopy['sales'] }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold">{copy.title}</p>
        <span className="rounded-full bg-brand px-2 py-0.5 text-[9px] font-semibold text-white">
          {copy.badge}
        </span>
      </div>
      {copy.rows.map((row) => (
        <div
          key={row.client}
          className="flex items-center justify-between gap-2 rounded-lg border-2 border-foreground/10 px-2 py-1.5"
        >
          <span className="flex items-center gap-2">
            <span className="flex size-5 items-center justify-center rounded-md bg-panel text-[9px] font-bold text-foreground">
              {row.client.slice(0, 2)}
            </span>
            <span className="text-[10px] text-foreground">{row.client}</span>
          </span>
          <span className="text-[9px] font-semibold text-muted-foreground">{row.units}</span>
          <span
            className={cn(
              'rounded-full px-1.5 py-0.5 text-[9px] font-semibold',
              row.highlight ? 'bg-brand-soft text-brand' : 'bg-panel text-muted-foreground',
            )}
          >
            {row.status}
          </span>
        </div>
      ))}
    </div>
  )
}
