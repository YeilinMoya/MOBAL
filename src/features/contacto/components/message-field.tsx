import { INPUT_CLASSES } from '@/features/contacto/components/input-classes'
import { cn } from '@/shared/ui/cn'

type Props = {
  label: string
  value: string
  placeholder: string
  hint: string
  error?: string
  onChange: (value: string) => void
}

export function MessageField({ label, value, placeholder, hint, error, onChange }: Props) {
  return (
<div className="mt-4">
  <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold">
    {label}
  </label>
  <textarea
    id="contact-message"
    name="message"
    rows={4}
    value={value}
    onChange={(event) => onChange(event.target.value)}
    aria-invalid={error ? true : undefined}
    aria-describedby={
      error ? 'contact-message-error' : 'contact-message-hint'
    }
    className={cn(INPUT_CLASSES, 'min-h-28 resize-y py-3 leading-relaxed')}
    placeholder={placeholder}
  />
  {error ? (
    <p id="contact-message-error" className="mt-1.5 text-xs text-destructive">
      {error}
    </p>
  ) : (
    <p id="contact-message-hint" className="mt-1.5 text-xs text-muted-foreground">
      {hint}
    </p>
  )}
</div>
  )
}
