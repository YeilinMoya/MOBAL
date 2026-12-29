export function StepHeading({ step, title }: { step: string; title: string }) {
  return (
    <h3 className="font-display text-xl font-bold tracking-tight">
      <span className="mr-2 inline-flex size-8 items-center justify-center rounded-full bg-foreground font-display text-sm font-bold text-background">
        {step}
      </span>
      {title}
    </h3>
  )
}
