import type { NavItem } from '@/shared/layout/content/header'
import { cn } from '@/shared/ui/cn'

export function DesktopNav({ label, items, active }: { label: string; items: NavItem[]; active: string }) {
  return (
    <nav aria-label={label} className="hidden items-center gap-1 md:flex">
      {items.map((item) => {
        const isActive = active === item.href.slice(1)
        return (
          <a
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'location' : undefined}
            className={cn(
              'rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors',
              isActive
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:bg-panel hover:text-foreground',
            )}
          >
            {item.label}
          </a>
        )
      })}
    </nav>
  )
}
