'use client'

import { useRef, useState, type PointerEvent } from 'react'

export function useTilt() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    setTilt({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    })
  }

  const resetTilt = () => setTilt({ x: 0, y: 0 })

  return { stageRef, tilt, handleMove, resetTilt }
}
