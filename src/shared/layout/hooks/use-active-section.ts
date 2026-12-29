'use client'

import { useEffect, useState } from 'react'
import type { NavItem } from '@/shared/layout/content/header'

export function useActiveSection(nav: NavItem[]) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((section): section is HTMLElement => Boolean(section))
    if (!sections.length || typeof IntersectionObserver === 'undefined') return

    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        const current = nav.find((item) => visible.has(item.href.slice(1)))
        setActive(current ? current.href.slice(1) : '')
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [nav])

  return active
}
