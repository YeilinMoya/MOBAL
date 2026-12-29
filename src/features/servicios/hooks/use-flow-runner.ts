'use client'

import { useEffect, useState } from 'react'
import type { FlowPhase } from '@/features/servicios/domain/flow'

export function useFlowRunner(stepCount: number) {
  const [phase, setPhase] = useState<FlowPhase>('idle')
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    if (phase !== 'running') return
    const timeout = window.setTimeout(() => {
      if (activeStep >= stepCount - 1) {
        setPhase('done')
      } else {
        setActiveStep((value) => value + 1)
      }
    }, 760)
    return () => window.clearTimeout(timeout)
  }, [phase, activeStep, stepCount])

  const start = () => {
    setActiveStep(0)
    setPhase('running')
  }
  const reset = () => {
    setActiveStep(0)
    setPhase('idle')
  }

  return { phase, activeStep, start, reset }
}
