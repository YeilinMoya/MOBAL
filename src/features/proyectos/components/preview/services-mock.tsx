import type { PreviewCopy } from '@/features/proyectos/content/previews'
import { cn } from '@/shared/ui/cn'

export function ServicesMock({ copy }: { copy: PreviewCopy['services'] }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-[11px] font-bold tracking-tight">{copy.title}</p>
        <span className="text-[9px] font-semibold text-muted-foreground">{copy.shipping}</span>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {copy.products.map((product, index) => (
          <div key={product.code}>
            <div
              className={cn(
                'flex aspect-square items-end justify-center rounded-lg p-1.5',
                index === 0 ? 'bg-brand' : index === 1 ? 'bg-sun' : 'bg-brand-soft',
              )}
            >
              <span
                className={cn(
                  'text-[9px] font-bold',
                  index === 0 ? 'text-white' : 'text-foreground',
                )}
              >
                {product.code}
              </span>
            </div>
            <p className="mt-1 truncate text-[9px] font-semibold text-foreground">{product.name}</p>
            <p className="text-[9px] text-muted-foreground">{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
