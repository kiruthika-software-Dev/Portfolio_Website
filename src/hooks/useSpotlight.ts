import type { CSSProperties, PointerEvent } from 'react'
import { useReducedMotion } from 'motion/react'

export function useSpotlight() {
  const reduceMotion = useReducedMotion()

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  function handlePointerLeave(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty('--spot-x', '50%')
    event.currentTarget.style.setProperty('--spot-y', '50%')
  }

  return {
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
  }
}

export type SpotlightStyle = CSSProperties & {
  '--spot-x': string
  '--spot-y': string
}
