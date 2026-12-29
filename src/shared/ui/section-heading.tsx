import type { ReactNode } from 'react'
import { cn } from '@/shared/ui/cn'

export function SectionHeading({
  index,
  label,
  title,
  description,
  tone = 'default',
}: {
  index: string
  label: string
  title: ReactNode
  description?: string
  tone?: 'default' | 'invert'
}) {
  const invert = tone === 'invert'

  return (
    <div className="flex flex-col gap-4">
      <span
        className={cn(
          'inline-flex w-fit items-center gap-2 rounded-full border-2 px-3.5 py-1.5 text-xs font-semibold',
          invert ? 'border-white/30 bg-white/10 text-white' : 'border-foreground bg-sun text-foreground',
        )}
      >
        <span className={invert ? 'text-white/70' : 'text-brand'}>{index}</span>
        {label}
      </span>
      <h2
        className={cn(
          'max-w-3xl font-display text-[clamp(2.1rem,4.6vw,3.6rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-balance',
          invert ? 'text-white' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'max-w-xl text-base leading-relaxed md:text-lg',
            invert ? 'text-white/80' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
