export type SplitTitle = { titleBefore: string; titleHighlight: string; titleAfter: string }

export function HighlightTitle({ titleBefore, titleHighlight, titleAfter }: SplitTitle) {
  return (
    <>
      {titleBefore}
      <span className="text-brand">{titleHighlight}</span>
      {titleAfter}
    </>
  )
}
