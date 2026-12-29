export type FlowPhase = 'idle' | 'running' | 'done'

export function stepState(phase: FlowPhase, index: number, activeStep: number): FlowPhase {
  if (phase === 'done' || index < activeStep) return 'done'
  if (index === activeStep && phase === 'running') return 'running'
  return 'idle'
}
