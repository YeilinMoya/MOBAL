import type { Lang } from '@/shared/i18n/lang'

export type DeviceId = 'mobile' | 'tablet' | 'desktop'

export type DemoCopy = {
  web: {
    deviceGroup: string
    devices: { id: DeviceId; label: string; width: number; readout: string; cols: string }[]
    widthNote: string
    nav: string[]
    caption: string
  }
  app: {
    initialTasks: string[]
    title: string
    subtitle: string
    ready: string
    progressLabel: string
    newTaskLabel: string
    placeholder: string
    addTask: string
    caption: string
  }
  software: {
    steps: string[]
    title: string
    subtitle: string
    status: { idle: string; running: string; done: string }
    inProgress: string
    idleNote: string
    stepLabel: string
    ofLabel: string
    doneNote: string
    reset: string
    runningCta: string
    runCta: string
    caption: string
  }
  automation: {
    groupLabel: string
    modes: {
      manual: { label: string; minutes: number; steps: string[] }
      auto: { label: string; minutes: number; steps: string[] }
    }
    rowManual: string
    rowAuto: string
    caption: string
  }
}

export const DEMO_COPY: Record<Lang, DemoCopy> = {
  es: {
    web: {
      deviceGroup: 'Cambiar tamaño de pantalla',
      devices: [
        { id: 'mobile', label: 'Móvil', width: 184, readout: '390 px', cols: 'grid-cols-1' },
        { id: 'tablet', label: 'Tablet', width: 300, readout: '768 px', cols: 'grid-cols-2' },
        { id: 'desktop', label: 'Escritorio', width: 620, readout: '1440 px', cols: 'grid-cols-3' },
      ],
      widthNote: 'de ancho',
      nav: ['Catálogo', 'Pedidos', 'Entregas'],
      caption: 'Cambia el tamaño y mira cómo se adapta.',
    },
    app: {
      initialTasks: [
        'Revisar pedido #1042',
        'Confirmar stock en bodega',
        'Programar despacho',
        'Avisar al cliente',
      ],
      title: 'Pedidos de hoy',
      subtitle: 'Demo · operación',
      ready: 'listos',
      progressLabel: 'Progreso de tareas',
      newTaskLabel: 'Nueva tarea',
      placeholder: 'Agregar tarea…',
      addTask: 'Agregar tarea',
      caption: 'Marca, agrega y completa tareas: así se siente una herramienta real.',
    },
    software: {
      steps: ['Validar pedido', 'Reservar stock', 'Generar factura', 'Notificar al cliente'],
      title: 'Motor de flujo',
      subtitle: 'Pedido #1042',
      status: { idle: 'en espera', running: 'ejecutando', done: 'completado' },
      inProgress: 'en curso',
      idleNote: 'Sin ejecutar',
      stepLabel: 'Paso',
      ofLabel: 'de',
      doneNote: 'Listo · sin intervención manual',
      reset: 'Reiniciar',
      runningCta: 'Ejecutando…',
      runCta: 'Ejecutar flujo',
      caption: 'Ejecuta el flujo y mira cómo corre solo.',
    },
    automation: {
      groupLabel: 'Comparar proceso manual con proceso automatizado',
      modes: {
        manual: {
          label: 'Manual',
          minutes: 18,
          steps: [
            'Copiar los datos de la hoja',
            'Escribir el correo al cliente',
            'Crear el registro en el sistema',
            'Emitir la factura',
            'Confirmar el envío',
          ],
        },
        auto: {
          label: 'Automatizado',
          minutes: 1,
          steps: ['El formulario recibe el pedido', 'El flujo se ejecuta solo', 'Registro, factura y aviso listos'],
        },
      },
      rowManual: 'Manual',
      rowAuto: 'Automático',
      caption: 'Ejemplo ilustrativo · tiempo por solicitud',
    },
  },
  en: {
    web: {
      deviceGroup: 'Change screen size',
      devices: [
        { id: 'mobile', label: 'Mobile', width: 184, readout: '390 px', cols: 'grid-cols-1' },
        { id: 'tablet', label: 'Tablet', width: 300, readout: '768 px', cols: 'grid-cols-2' },
        { id: 'desktop', label: 'Desktop', width: 620, readout: '1440 px', cols: 'grid-cols-3' },
      ],
      widthNote: 'wide',
      nav: ['Catalog', 'Orders', 'Deliveries'],
      caption: 'Change the size and watch it adapt.',
    },
    app: {
      initialTasks: [
        'Review order #1042',
        'Confirm warehouse stock',
        'Schedule dispatch',
        'Notify the customer',
      ],
      title: "Today's orders",
      subtitle: 'Demo · operations',
      ready: 'done',
      progressLabel: 'Task progress',
      newTaskLabel: 'New task',
      placeholder: 'Add a task…',
      addTask: 'Add task',
      caption: 'Check off, add and complete tasks: this is how a real tool feels.',
    },
    software: {
      steps: ['Validate order', 'Reserve stock', 'Generate invoice', 'Notify customer'],
      title: 'Flow engine',
      subtitle: 'Order #1042',
      status: { idle: 'idle', running: 'running', done: 'done' },
      inProgress: 'in progress',
      idleNote: 'Not run yet',
      stepLabel: 'Step',
      ofLabel: 'of',
      doneNote: 'Done · no manual intervention',
      reset: 'Reset',
      runningCta: 'Running…',
      runCta: 'Run flow',
      caption: 'Run the flow and watch it work on its own.',
    },
    automation: {
      groupLabel: 'Compare a manual process with an automated one',
      modes: {
        manual: {
          label: 'Manual',
          minutes: 18,
          steps: [
            'Copy the data from the sheet',
            'Write the email to the customer',
            'Create the record in the system',
            'Issue the invoice',
            'Confirm the shipment',
          ],
        },
        auto: {
          label: 'Automated',
          minutes: 1,
          steps: [
            'The form receives the order',
            'The flow runs on its own',
            'Record, invoice and alert ready',
          ],
        },
      },
      rowManual: 'Manual',
      rowAuto: 'Automated',
      caption: 'Illustrative example · time per request',
    },
  },
}
