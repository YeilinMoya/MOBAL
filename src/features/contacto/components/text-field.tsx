import { INPUT_CLASSES } from '@/features/contacto/components/input-classes'
import { cn } from '@/shared/ui/cn'

type Props = {
  field: 'name' | 'email' | 'company'
  label: string
  value: string
  placeholder: string
  autoComplete: string
  type?: string
  error?: string
  onChange: (value: string) => void
}

export function TextField({ field, label, value, placeholder, autoComplete, type, error, onChange }: Props) {
  const id = `contact-${field}`

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        name={field}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(INPUT_CLASSES, 'h-12')}
        placeholder={placeholder}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
