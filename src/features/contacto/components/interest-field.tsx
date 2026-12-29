import { INPUT_CLASSES } from '@/features/contacto/components/input-classes'
import type { Interest } from '@/features/contacto/types'
import { cn } from '@/shared/ui/cn'

type Props = {
  label: string
  unsureLabel: string
  value: Interest
  options: { id: string; name: string }[]
  onChange: (value: Interest) => void
}

export function InterestField({ label, unsureLabel, value, options, onChange }: Props) {
  return (
<div>
  <label htmlFor="contact-interest" className="mb-1.5 block text-sm font-semibold">
    {label}
  </label>
  <select
    id="contact-interest"
    name="interest"
    value={value}
    onChange={(event) => onChange(event.target.value as Interest)}
    className={cn(INPUT_CLASSES, 'h-12')}
  >
    {options.map((option) => (
      <option key={option.id} value={option.id}>
        {option.name}
      </option>
    ))}
    <option value="unsure">{unsureLabel}</option>
  </select>
</div>
  )
}
