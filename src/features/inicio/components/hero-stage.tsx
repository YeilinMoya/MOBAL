'use client'

import { useTilt } from '@/features/inicio/hooks/use-tilt'
import { ProjectPreview } from '@/features/proyectos'

export function HeroStage() {
  const { stageRef, tilt, handleMove, resetTilt } = useTilt()

  return (
    <div className="lg:col-span-5">
      <div
        ref={stageRef}
        onPointerMove={handleMove}
        onPointerLeave={resetTilt}
        className="relative mx-auto h-[23rem] w-full max-w-sm md:h-[27rem] md:max-w-lg lg:max-w-none"
      >
        <div className="animate-float-a absolute inset-x-0 top-8 mx-auto w-[82%] max-w-sm">
          <div
            className="sticker overflow-hidden rounded-3xl bg-sun"
            style={{
              transform: `translate3d(${tilt.x * 14}px, ${tilt.y * 14}px, 0) rotate(-3deg)`,
              transition: 'transform 150ms ease-out',
            }}
          >
            <ProjectPreview kind="reservations" className="h-64 sm:h-72" />
          </div>
        </div>

        <div className="animate-float-b absolute top-0 right-0 hidden w-60 md:block">
          <div
            className="sticker-sm overflow-hidden rounded-2xl bg-card"
            style={{
              transform: `translate3d(${tilt.x * 26}px, ${tilt.y * 26}px, 0) rotate(4deg)`,
              transition: 'transform 150ms ease-out',
            }}
          >
            <ProjectPreview kind="flow" className="h-50 p-2" />
          </div>
        </div>

        <div className="animate-float-c absolute bottom-0 left-0 hidden w-60 md:block">
          <div
            className="sticker-sm overflow-hidden rounded-2xl bg-brand-soft"
            style={{
              transform: `translate3d(${tilt.x * 22}px, ${tilt.y * 22}px, 0) rotate(3deg)`,
              transition: 'transform 150ms ease-out',
            }}
          >
            <ProjectPreview kind="sales" className="h-50 p-2" />
          </div>
        </div>
      </div>
    </div>
  )
}
