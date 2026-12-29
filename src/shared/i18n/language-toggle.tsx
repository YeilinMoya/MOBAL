'use client'

import { useLanguage } from '@/shared/i18n/language-context'
import { LANGUAGES } from '@/shared/i18n/lang'
import { cn } from '@/shared/ui/cn'

const LABELS = {
  es: 'Idioma del sitio',
  en: 'Site language',
} as const

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage()

  return (
    <div
      role="group"
      aria-label={LABELS[lang]}
      className={cn(
        'inline-flex items-center rounded-full border-2 border-foreground/20 bg-card p-0.5',
        className,
      )}
    >
      {LANGUAGES.map((option) => {
        const active = option.id === lang
        return (
          <button
            key={option.id}
            type="button"
            lang={option.id}
            onClick={() => setLang(option.id)}
            aria-pressed={active}
            className={cn(
              'rounded-full px-2.5 py-1 text-xs font-bold transition-colors focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none',
              active
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {option.label}
            <span className="sr-only"> — {option.name}</span>
          </button>
        )
      })}
    </div>
  )
}
