import type { Lang } from '@/shared/i18n/lang'

export type PreviewCopy = {
  sales: {
    title: string
    badge: string
    rows: { client: string; units: string; status: string; highlight: boolean }[]
  }
  reservations: {
    title: string
    month: string
    days: string[]
    note: string
  }
  services: {
    title: string
    shipping: string
    products: { name: string; price: string; code: string }[]
  }
  flow: {
    title: string
    badge: string
    steps: { label: string; tag: string }[]
  }
}

export const PREVIEW_COPY: Record<Lang, PreviewCopy> = {
  es: {
    sales: {
      title: "Ventas del día",
      badge: "Nuevo",
      rows: [
        { client: "Gorras", units: '2 uds', status: "Tarjeta", highlight: true },
        { client: "Imanes", units: '4 uds', status: "Efectivo", highlight: false },
        { client: "Camisas", units: '1 uds', status: "Efectivo", highlight: false },
        { client: "Llaveros", units: '3 uds', status: "Nuevo", highlight: true },
      ],
    },
    reservations: {
      title: "Reservar · Mesa",
      month: "Ejemplo",
      days: ["L", "M", "X", "J", "V", "S", "D"],
      note: "12:00 · mesa · confirmada",
    },
    services: {
      title: 'Martha Massage',
      shipping: "A domicilio",
      products: [
        { name: "Servicios", price: "Editable", code: 'M—01' },
        { name: "Galería", price: "Editable", code: 'M—02' },
        { name: "Reseñas", price: "Editable", code: 'M—03' },
      ],
    },
    flow: {
      title: 'Cobranza · flujo activo',
      badge: 'Auto',
      steps: [
        { label: 'Factura emitida', tag: 'Día 0' },
        { label: 'Recordatorio', tag: 'Día 7' },
        { label: 'Aviso al equipo', tag: 'Día 14' },
        { label: 'Confirmación de pago', tag: 'Al recibir' },
      ],
    },
  },
  en: {
    sales: {
      title: "Today's sales",
      badge: "New",
      rows: [
        { client: "Caps", units: '2 pcs', status: "Card", highlight: true },
        { client: "Magnets", units: '4 pcs', status: "Cash", highlight: false },
        { client: "Shirts", units: '1 pcs', status: "Cash", highlight: false },
        { client: "Keychains", units: '3 pcs', status: "New", highlight: true },
      ],
    },
    reservations: {
      title: "Book · Table",
      month: "Sample",
      days: ["M", "T", "W", "T", "F", "S", "S"],
      note: "12:00 · table · confirmed",
    },
    services: {
      title: 'Martha Massage',
      shipping: "At home",
      products: [
        { name: "Services", price: "Editable", code: 'M—01' },
        { name: "Gallery", price: "Editable", code: 'M—02' },
        { name: "Reviews", price: "Editable", code: 'M—03' },
      ],
    },
    flow: {
      title: 'Collections · active flow',
      badge: 'Auto',
      steps: [
        { label: 'Invoice issued', tag: 'Day 0' },
        { label: 'Reminder', tag: 'Day 7' },
        { label: 'Team alert', tag: 'Day 14' },
        { label: 'Payment confirmed', tag: 'On receipt' },
      ],
    },
  },
}
