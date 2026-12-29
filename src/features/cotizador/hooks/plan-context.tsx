'use client'

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react'
import { DEFAULT_PLAN } from '@/features/cotizador/content/plan'
import type { PlanState } from '@/features/cotizador/domain/types'

type PlanContextValue = {
  plan: PlanState
  setPlan: Dispatch<SetStateAction<PlanState>>
  attached: boolean
  setAttached: (value: boolean) => void
  sendPlanToContact: () => void
}

const PlanContext = createContext<PlanContextValue | null>(null)

export function PlanProvider({ children }: { children: ReactNode }) {
  const [plan, setPlan] = useState<PlanState>(DEFAULT_PLAN)
  const [attached, setAttached] = useState(false)

  const sendPlanToContact = useCallback(() => {
    setAttached(true)
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <PlanContext.Provider value={{ plan, setPlan, attached, setAttached, sendPlanToContact }}>
      {children}
    </PlanContext.Provider>
  )
}

export function usePlan() {
  const context = useContext(PlanContext)
  if (!context) throw new Error('usePlan debe usarse dentro de PlanProvider')
  return context
}
