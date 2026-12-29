export type MessageSection = { title: string; lines: string[]; list?: boolean }

export type Message = { intro: string; sections: MessageSection[]; footer?: string }

export type Channel = 'whatsapp' | 'email'

function formatSection({ title, lines, list }: MessageSection, channel: Channel): string {
  const heading = title.toUpperCase()

  if (channel === 'whatsapp') {
    const items = list ? lines.map((line) => `• ${line}`) : lines
    return [`*${heading}*`, ...items].join('\n')
  }

  const items = list ? lines.map((line) => `- ${line}`) : lines
  return [heading, '-'.repeat(heading.length), ...items].join('\n')
}

export function formatMessage({ intro, sections, footer }: Message, channel: Channel): string {
  const blocks = [intro, ...sections.map((section) => formatSection(section, channel))]
  if (footer) blocks.push(footer)
  return blocks.join('\n\n')
}
