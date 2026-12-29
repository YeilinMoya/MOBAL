import { cn } from '@/shared/ui/cn'

type LogoProps = {
  className?: string
}

/** El sol Mobal: disco amarillo con la M calada en tinta. */
export function MobalSunMark({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      className={cn('block shrink-0', className)}
    >
      <circle cx="60" cy="60" r="50" className="fill-sun stroke-sun-foreground" strokeWidth="6" />
      <path
        d="M32 82 V41 L60 66 L88 41 V82"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="15"
        className="stroke-sun-foreground"
      />
    </svg>
  )
}

/** El punto final de la marca: también es un sol en miniatura. */
function SunDot({ className }: LogoProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-block size-[0.28em] rounded-full border-[0.07em] border-sun-foreground bg-sun align-baseline',
        className,
      )}
    />
  )
}

/** Isologo horizontal: sol Mobal + MOBAL + punto sol. Hereda el tamaño de fuente. */
export function MobalIsologo({ className, markClassName }: LogoProps & { markClassName?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-[0.36em] font-display leading-none font-extrabold tracking-[-0.055em]',
        className,
      )}
    >
      <MobalSunMark className={cn('size-[1.5em]', markClassName)} />
      <span>
        MOBAL
        <SunDot className="ml-[0.07em]" />
      </span>
    </span>
  )
}

/** Wordmark monumental para el pie: la O es el sol Mobal. Hereda el tamaño de fuente. */
export function MobalDisplayWordmark({ className }: LogoProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex items-baseline font-display leading-[0.8] font-extrabold tracking-[-0.055em] select-none',
        className,
      )}
    >
      <span>M</span>
      <MobalSunMark className="mx-[0.005em] size-[0.78em]" />
      <span>BAL</span>
      <SunDot className="ml-[0.03em] size-[0.17em] border-[0.042em]" />
    </span>
  )
}
