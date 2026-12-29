import type { PreviewCopy } from '@/features/proyectos/content/previews'
import { cn } from '@/shared/ui/cn'

export function ReservationsMock({ copy }: { copy: PreviewCopy['reservations'] }) {
  const slots = ['09:00', '10:30', '12:00', '16:00', '17:30', '18:00']

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-bold">{copy.title}</p>
        <span className="text-[9px] font-semibold text-muted-foreground">{copy.month}</span>
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1">
        {copy.days.map((day, index) => (
          <span
            key={`${day}-${index}`}
            className={cn(
              'flex h-6 items-center justify-center rounded-md text-[9px] font-bold',
              index === 2 ? 'bg-brand text-white' : 'bg-panel text-muted-foreground',
            )}
          >
            {day}
          </span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {slots.map((slot, index) => (
          <span
            key={slot}
            className={cn(
              'rounded-lg border-2 px-2 py-1.5 text-center text-[10px] font-semibold',
              index === 1
                ? 'border-brand bg-brand-soft text-brand'
                : 'border-foreground/10 text-muted-foreground',
              index === 5 && 'border-dashed opacity-50',
            )}
          >
            {slot}
          </span>
        ))}
      </div>
      <p className="mt-2 text-[9px] font-semibold text-muted-foreground">{copy.note}</p>
    </div>
  )
}
