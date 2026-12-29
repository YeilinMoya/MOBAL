'use client'

import { useState } from 'react'
import type { DemoCopy, DeviceId } from '@/features/servicios/content/demos'
import { cn } from '@/shared/ui/cn'

export function WebDemo({ copy }: { copy: DemoCopy['web'] }) {
  const [deviceId, setDeviceId] = useState<DeviceId>('desktop')
  const device = copy.devices.find((item) => item.id === deviceId) ?? copy.devices[2]

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label={copy.deviceGroup}
          className="inline-flex gap-1 rounded-full border-2 border-foreground/15 bg-card p-1"
        >
          {copy.devices.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setDeviceId(item.id)}
              aria-pressed={deviceId === item.id}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none',
                deviceId === item.id
                  ? 'bg-brand text-white'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-xs font-semibold text-muted-foreground">
          {device.readout} {copy.widthNote}
        </p>
      </div>

      <div className="bg-dots mt-4 flex justify-center overflow-hidden rounded-2xl border-2 border-foreground/15 bg-panel p-4 sm:p-6">
        <div
          className="w-full overflow-hidden rounded-2xl border-2 border-foreground/20 bg-card shadow-sm transition-[max-width] duration-500 ease-out"
          style={{ maxWidth: device.width }}
        >
          <div className="flex items-center justify-between border-b-2 border-foreground/10 px-3 py-2">
            <span className="font-display text-sm font-extrabold tracking-tight">
              NORTE<span className="text-brand">.</span>
            </span>
            <span aria-hidden className="flex items-center gap-1.5">
              <span className="h-1 w-5 rounded-full bg-foreground/15" />
              <span className="h-1 w-5 rounded-full bg-foreground/15" />
              {device.id !== 'mobile' ? (
                <span className="h-1 w-5 rounded-full bg-foreground/15" />
              ) : null}
              <span className="ml-1 h-3.5 w-8 rounded-full bg-brand" />
            </span>
          </div>
          <div className="p-3 sm:p-4">
            <div className="flex aspect-16/7 flex-col justify-end rounded-xl bg-brand-soft p-3 sm:p-4">
              <div className="h-2 w-2/3 rounded-full bg-foreground/80" />
              <div className="mt-2 h-1.5 w-1/2 rounded-full bg-foreground/25" />
              <div className="mt-3 h-4 w-16 rounded-full bg-brand" />
            </div>
            <div className={cn('mt-3 grid gap-2 transition-all duration-500', device.cols)}>
              {copy.nav.map((label) => (
                <div
                  key={label}
                  className="rounded-xl border-2 border-foreground/10 bg-background/70 p-2.5"
                >
                  <p className="text-[11px] font-semibold">{label}</p>
                  <div className="mt-1.5 h-1 w-full rounded-full bg-foreground/10" />
                  <div className="mt-1 h-1 w-4/5 rounded-full bg-foreground/10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">{copy.caption}</p>
    </div>
  )
}
