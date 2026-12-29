export type ServiceId = 'web' | 'apps' | 'software' | 'automation'

export type Service = {
  id: ServiceId
  index: string
  name: string
  tagline: string
  bullets: string[]
  stack: string[]
}
