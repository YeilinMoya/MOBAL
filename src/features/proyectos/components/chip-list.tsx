export function ChipList({ items, label }: { items: string[]; label: string }) {
  return (
    <div>
      <h3 className="text-xs font-bold text-brand">{label}</h3>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-full border-2 border-foreground/15 bg-background px-3 py-1 text-xs font-semibold text-foreground"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
