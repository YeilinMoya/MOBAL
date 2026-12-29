export function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border-2 border-foreground/15 bg-card p-4">
      <p className="text-sm font-bold text-foreground">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  )
}
