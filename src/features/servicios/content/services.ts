import type { Service } from '@/features/servicios/types'
import type { Lang } from '@/shared/i18n/lang'

export const SERVICES: Record<Lang, Service[]> = {
  es: [
    {
      id: 'web',
      index: '01',
      name: 'Desarrollo web',
      tagline: 'Sitios que trabajan por tu negocio.',
      bullets: ['Diseño a medida', 'Rápido y responsive', 'SEO técnico', 'Panel editable'],
      stack: ['Next.js', 'Tailwind CSS', 'Vercel'],
    },
    {
      id: 'apps',
      index: '02',
      name: 'Aplicaciones web',
      tagline: 'Herramientas que tu equipo usa a diario.',
      bullets: ['Usuarios y permisos', 'Paneles claros', 'Datos en tiempo real', 'Reportes útiles'],
      stack: ['React', 'Node.js', 'PostgreSQL'],
    },
    {
      id: 'software',
      index: '03',
      name: 'Software a medida',
      tagline: 'Sistemas hechos para tu operación.',
      bullets: ['Análisis del proceso', 'Arquitectura escalable', 'Integraciones', 'Traspaso completo'],
      stack: ['TypeScript', 'PostgreSQL', 'APIs REST'],
    },
    {
      id: 'automation',
      index: '04',
      name: 'Automatización',
      tagline: 'Menos tareas repetidas. Más tiempo.',
      bullets: ['Flujos entre apps', 'Alertas automáticas', 'Cero copiar y pegar', 'Monitoreo'],
      stack: ['APIs', 'Webhooks', 'Scripts'],
    },
  ],
  en: [
    {
      id: 'web',
      index: '01',
      name: 'Web development',
      tagline: 'Websites that work for your business.',
      bullets: ['Custom design', 'Fast and responsive', 'Technical SEO', 'Editable dashboard'],
      stack: ['Next.js', 'Tailwind CSS', 'Vercel'],
    },
    {
      id: 'apps',
      index: '02',
      name: 'Web applications',
      tagline: 'Tools your team uses every day.',
      bullets: ['Users and permissions', 'Clear dashboards', 'Real-time data', 'Useful reports'],
      stack: ['React', 'Node.js', 'PostgreSQL'],
    },
    {
      id: 'software',
      index: '03',
      name: 'Custom software',
      tagline: 'Systems built for your operation.',
      bullets: ['Process analysis', 'Scalable architecture', 'Integrations', 'Full handover'],
      stack: ['TypeScript', 'PostgreSQL', 'APIs REST'],
    },
    {
      id: 'automation',
      index: '04',
      name: 'Automation',
      tagline: 'Fewer repetitive tasks. More time.',
      bullets: ['Flows between apps', 'Automatic alerts', 'Zero copy and paste', 'Monitoring'],
      stack: ['APIs', 'Webhooks', 'Scripts'],
    },
  ],
}
