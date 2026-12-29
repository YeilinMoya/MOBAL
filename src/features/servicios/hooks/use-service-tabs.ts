'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import type { Service, ServiceId } from '@/features/servicios/types'

export function useServiceTabs(services: Service[]) {
  const [activeId, setActiveId] = useState<ServiceId>(services[0].id)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const activeIndex = services.findIndex((service) => service.id === activeId)
  const activeService = services[activeIndex] ?? services[0]

  const focusTab = (index: number) => {
    const next = services[(index + services.length) % services.length]
    setActiveId(next.id)
    tabRefs.current[next.id]?.focus()
  }

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault()
      focusTab(index + 1)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault()
      focusTab(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusTab(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusTab(services.length - 1)
    }
  }

  return { activeId, activeService, setActiveId, tabRefs, onTabKeyDown }
}
