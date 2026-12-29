import { ArrowUpRight } from 'lucide-react'
import type { NavItem } from '@/shared/layout/content/header'

type Props = { label: string; cta: string; items: NavItem[]; onNavigate: () => void }

export function MobileMenu({ label, cta, items, onNavigate }: Props) {
  return (
    <div
      id="menu-movil"
      className="bg-dots absolute inset-x-0 top-16 z-40 flex h-[calc(100dvh-4rem)] flex-col justify-between overflow-y-auto border-t-2 border-foreground bg-background px-5 pt-5 pb-8 md:hidden"
    >
      <nav aria-label={label} className="flex flex-col">
        {items.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className="flex items-center justify-between border-b-2 border-foreground/10 py-5 font-display text-3xl font-bold tracking-tight text-foreground"
          >
            {item.label}
            <span className="font-display text-base font-bold text-brand">
              {String(index + 1).padStart(2, '0')}
            </span>
          </a>
        ))}
      </nav>
      <a
        href="#cotizador"
        onClick={onNavigate}
        className="sticker mt-8 inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-sun font-display text-lg font-bold text-foreground"
      >
        {cta}
        <ArrowUpRight aria-hidden className="size-5" />
      </a>
    </div>
  )
}
