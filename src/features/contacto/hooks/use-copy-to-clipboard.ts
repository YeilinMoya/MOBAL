'use client'

import { useState } from 'react'

export function useCopyToClipboard() {
  const [copyState, setCopyState] = useState<'idle' | 'ok' | 'error'>('idle')

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopyState('ok')
      window.setTimeout(() => setCopyState('idle'), 2400)
    } catch {
      setCopyState('error')
    }
  }

  return { copyState, copyText, resetCopy: () => setCopyState('idle') }
}
