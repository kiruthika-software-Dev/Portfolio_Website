import { useRef, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, type HTMLMotionProps } from 'motion/react'

type MotionLinkProps = HTMLMotionProps<'a'> & {
  children: ReactNode
  magnetic?: boolean
  magneticStrength?: number
}

export function MotionLink({
  children,
  magnetic = false,
  magneticStrength = 0.12,
  ...props
}: MotionLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 24 })
  const springY = useSpring(y, { stiffness: 260, damping: 24 })

  function handlePointerMove(event: ReactPointerEvent<HTMLAnchorElement>) {
    if (!magnetic || reduceMotion) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set(Math.max(-8, Math.min(8, (event.clientX - (rect.left + rect.width / 2)) * magneticStrength)))
    y.set(Math.max(-6, Math.min(6, (event.clientY - (rect.top + rect.height / 2)) * magneticStrength)))
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      {...props}
      ref={ref}
      style={{ ...props.style, x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.a>
  )
}

type MotionButtonProps = HTMLMotionProps<'button'> & {
  children: ReactNode
  magnetic?: boolean
  magneticStrength?: number
}

export function MotionButton({
  children,
  magnetic = false,
  magneticStrength = 0.12,
  ...props
}: MotionButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 24 })
  const springY = useSpring(y, { stiffness: 260, damping: 24 })

  function handlePointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!magnetic || reduceMotion) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set(Math.max(-8, Math.min(8, (event.clientX - (rect.left + rect.width / 2)) * magneticStrength)))
    y.set(Math.max(-6, Math.min(6, (event.clientY - (rect.top + rect.height / 2)) * magneticStrength)))
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      {...props}
      ref={ref}
      style={{ ...props.style, x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.button>
  )
}
