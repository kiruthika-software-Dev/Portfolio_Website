import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Group, Points, Mesh } from 'three'

export type ThemeMode = 'dark' | 'light'

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0))
  return t * t * (3 - 2 * t)
}

interface CoreRigProps {
  scrollRef: React.MutableRefObject<number>
  pointerRef: React.MutableRefObject<{ x: number; y: number }>
  routeBias: number
  theme: ThemeMode
}

function CoreRig({ scrollRef, pointerRef, routeBias, theme }: CoreRigProps) {
  const isDark = theme === 'dark'
  const rootRef = useRef<Group>(null)
  const shellLeftRef = useRef<Mesh>(null)
  const shellRightRef = useRef<Mesh>(null)
  const innerKnotRef = useRef<Mesh>(null)
  const ringMainRef = useRef<Mesh>(null)
  const ringHaloRef = useRef<Group>(null)
  const arcRef = useRef<Mesh>(null)
  const particlesRef = useRef<Points>(null)
  const currentProgress = useRef(0)
  const lightMix = useRef(isDark ? 0 : 1)
  useEffect(() => {
    if (routeBias >= 0) currentProgress.current = routeBias
  }, [routeBias])

  const palette = useMemo(
    () => ({
      dark: {
        shell: new THREE.Color('#252a4a'),
        shellEmissive: new THREE.Color('#1e1b4b'),
        wire: new THREE.Color('#9b7bff'),
        knot: new THREE.Color('#f6b978'),
        ring: new THREE.Color('#c4b5fd'),
        arc: new THREE.Color('#9b7bff'),
        particle: new THREE.Color('#f6b978'),
      },
      light: {
        shell: new THREE.Color('#eee7f2'),
        shellEmissive: new THREE.Color('#e8c7a6'),
        wire: new THREE.Color('#59459a'),
        knot: new THREE.Color('#bd7042'),
        ring: new THREE.Color('#9471b5'),
        arc: new THREE.Color('#367f79'),
        particle: new THREE.Color('#d09a50'),
      },
    }),
    [],
  )
  const initialPalette = useRef(isDark ? palette.dark : palette.light).current
  const currentColors = useMemo(
    () => ({
      shell: new THREE.Color(),
      shellEmissive: new THREE.Color(),
      wire: new THREE.Color(),
      knot: new THREE.Color(),
      ring: new THREE.Color(),
      arc: new THREE.Color(),
      particle: new THREE.Color(),
    }),
    [],
  )

  const particlePositions = useMemo(() => {
    const count = 260
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 1.7 + (i % 6) * 0.16
      const theta = (i * 2.399963) % (Math.PI * 2)
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.cos(phi)
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return arr
  }, [])

  const haloIndices = useMemo(() => Array.from({ length: 11 }, (_, i) => i), [])

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const elapsed = state.clock.elapsedTime
    const targetLightMix = isDark ? 0 : 1
    lightMix.current = lerp(lightMix.current, targetLightMix, 1 - Math.exp(-delta * 9))
    const themeMix = lightMix.current
    currentColors.shell.copy(palette.dark.shell).lerp(palette.light.shell, themeMix)
    currentColors.shellEmissive
      .copy(palette.dark.shellEmissive)
      .lerp(palette.light.shellEmissive, themeMix)
    currentColors.wire.copy(palette.dark.wire).lerp(palette.light.wire, themeMix)
    currentColors.knot.copy(palette.dark.knot).lerp(palette.light.knot, themeMix)
    currentColors.ring.copy(palette.dark.ring).lerp(palette.light.ring, themeMix)
    currentColors.arc.copy(palette.dark.arc).lerp(palette.light.arc, themeMix)
    currentColors.particle.copy(palette.dark.particle).lerp(palette.light.particle, themeMix)
    const target = routeBias >= 0 ? routeBias : scrollRef.current
    currentProgress.current = lerp(currentProgress.current, target, 0.07)
    const p = currentProgress.current

    const focusW = smoothstep(0.10, 0.24, p) * (1 - smoothstep(0.30, 0.42, p))
    const aboutW = smoothstep(0.28, 0.42, p) * (1 - smoothstep(0.48, 0.60, p))
    const expW = smoothstep(0.46, 0.60, p) * (1 - smoothstep(0.64, 0.74, p))
    const workW = smoothstep(0.62, 0.76, p) * (1 - smoothstep(0.80, 0.88, p))
    const certsW = smoothstep(0.76, 0.88, p) * (1 - smoothstep(0.92, 0.98, p))
    const contactW = smoothstep(0.88, 1.0, p)

    let targetX = 1.75
    let targetY = 0.04
    let targetZ = -0.1
    let targetScale = 1.02

    targetX = lerp(targetX, -1.85, focusW)
    targetScale = lerp(targetScale, 0.90, focusW)

    targetX = lerp(targetX, 0.0, aboutW)
    targetScale = lerp(targetScale, 0.82, aboutW)

    targetX = lerp(targetX, 0.0, expW)
    targetY = lerp(targetY, -0.25, expW)
    targetZ = lerp(targetZ, -1.5, expW)
    targetScale = lerp(targetScale, 0.96, expW)

    targetX = lerp(targetX, 1.85, workW)
    targetY = lerp(targetY, 0.05, workW)
    targetScale = lerp(targetScale, 1.08, workW)

    targetX = lerp(targetX, 1.75, certsW)
    targetY = lerp(targetY, 0.0, certsW)
    targetScale = lerp(targetScale, 0.92, certsW)

    targetX = lerp(targetX, 0.0, contactW)
    targetY = lerp(targetY, -1.85, contactW)
    targetZ = lerp(targetZ, -0.8, contactW)
    targetScale = lerp(targetScale, 1.26, contactW)

    if (rootRef.current) {
      const px = pointerRef.current.x * 0.18
      const py = pointerRef.current.y * 0.12
      rootRef.current.position.x = lerp(rootRef.current.position.x, targetX + px, 0.075)
      rootRef.current.position.y = lerp(
        rootRef.current.position.y,
        targetY + Math.sin(elapsed * 0.42) * 0.06 - py,
        0.075,
      )
      rootRef.current.position.z = lerp(rootRef.current.position.z, targetZ, 0.075)
      const s = lerp(rootRef.current.scale.x, targetScale, 0.075)
      rootRef.current.scale.setScalar(s)
      rootRef.current.rotation.y += delta * (0.09 + focusW * 0.12)
      rootRef.current.rotation.x = lerp(
        rootRef.current.rotation.x,
        Math.sin(elapsed * 0.28) * 0.08 + focusW * 0.28 + py * 0.18,
        0.075,
      )
    }

    const splitDist = focusW * 0.24 + aboutW * 2.3
    if (shellLeftRef.current && shellRightRef.current) {
      shellLeftRef.current.position.x = lerp(shellLeftRef.current.position.x, -splitDist, 0.085)
      shellRightRef.current.position.x = lerp(shellRightRef.current.position.x, splitDist, 0.085)
      const shellMaterial = shellLeftRef.current.material as THREE.MeshPhysicalMaterial
      const wireMaterial = shellRightRef.current.material as THREE.MeshBasicMaterial
      const fade = expW + workW * 0.45 + certsW * 0.65
      shellMaterial.color.copy(currentColors.shell)
      shellMaterial.emissive.copy(currentColors.shellEmissive)
      shellMaterial.emissiveIntensity = lerp(0.28, 0.12, themeMix)
      shellMaterial.roughness = lerp(0.3, 0.22, themeMix)
      shellMaterial.metalness = lerp(0.45, 0.15, themeMix)
      shellMaterial.opacity = lerp(lerp(0.62, 0.22, fade), lerp(0.42, 0.14, fade), themeMix)
      wireMaterial.color.copy(currentColors.wire)
      wireMaterial.opacity = lerp(lerp(0.24, 0.08, expW), lerp(0.2, 0.08, expW), themeMix)
    }

    if (arcRef.current) {
      arcRef.current.scale.setScalar(lerp(0.01, 1.0, aboutW))
      const arcMaterial = arcRef.current.material as THREE.MeshBasicMaterial
      arcMaterial.color.copy(currentColors.arc)
      arcMaterial.opacity = aboutW * 0.38
    }

    if (innerKnotRef.current) {
      innerKnotRef.current.rotation.y -= delta * 0.16
      innerKnotRef.current.rotation.z += delta * 0.10
      const knotScale = lerp(0.68, 0.94, focusW) * lerp(1, 0.4, certsW) * lerp(1, 0.6, contactW)
      innerKnotRef.current.scale.setScalar(lerp(innerKnotRef.current.scale.x, knotScale, 0.085))
      const knotMaterial = innerKnotRef.current.material as THREE.MeshBasicMaterial
      knotMaterial.color.copy(currentColors.knot)
      knotMaterial.opacity = lerp(
        0.58,
        0.18,
        contactW * 0.8 + expW * 0.6,
      )
    }

    if (ringMainRef.current) {
      ringMainRef.current.rotation.x = lerp(1.18, Math.PI / 2 - 0.04, expW)
      ringMainRef.current.rotation.y = lerp(0.22, 0, expW)
      ringMainRef.current.scale.x = lerp(1.0, 2.8, expW)
      ringMainRef.current.scale.y = lerp(1.0, 0.18, expW)
      ringMainRef.current.rotation.z -= delta * (0.05 * (1 - expW))
      const ringMaterial = ringMainRef.current.material as THREE.MeshBasicMaterial
      ringMaterial.color.copy(currentColors.ring)
      ringMaterial.opacity = lerp(0.38, 0.62, expW)
    }

    if (ringHaloRef.current) {
      ringHaloRef.current.scale.setScalar(lerp(0.001, 1.0, certsW))
      ringHaloRef.current.rotation.y += delta * 0.1
      ringHaloRef.current.children.forEach((child, i) => {
        child.rotation.x = 0.72 + Math.sin(elapsed * 0.35 + i * 0.45) * 0.06
        child.position.y = (i - 5) * 0.22 * certsW
        const material = (child as Mesh).material as THREE.MeshBasicMaterial
        material.color.copy(i === 10 ? currentColors.knot : currentColors.wire)
      })
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * (0.025 + workW * 0.14)
      particlesRef.current.rotation.x = Math.sin(elapsed * 0.14) * 0.08
      const pScale = lerp(1.0, 1.48, workW) * lerp(1.0, 1.12, contactW)
      particlesRef.current.scale.setScalar(lerp(particlesRef.current.scale.x, pScale, 0.055))
      ;(particlesRef.current.material as THREE.PointsMaterial).color.copy(currentColors.particle)
    }
  })

  return (
    <group ref={rootRef} position={[1.75, 0.04, -0.1]}>
      <mesh ref={shellLeftRef}>
        <icosahedronGeometry args={[1.28, 1]} />
        <meshPhysicalMaterial
          color={initialPalette.shell}
          emissive={initialPalette.shellEmissive}
          emissiveIntensity={0.28}
          roughness={0.3}
          metalness={0.45}
          clearcoat={0.65}
          clearcoatRoughness={0.22}
          transparent
          opacity={0.62}
          flatShading
        />
      </mesh>

      <mesh ref={shellRightRef} rotation={[0.4, 1.2, 0.2]}>
        <icosahedronGeometry args={[1.31, 1]} />
        <meshBasicMaterial color={initialPalette.wire} wireframe transparent opacity={0.24} />
      </mesh>

      <mesh ref={innerKnotRef} scale={0.68}>
        <torusKnotGeometry args={[0.60, 0.055, 100, 12]} />
        <meshBasicMaterial color={initialPalette.knot} wireframe transparent opacity={0.58} />
      </mesh>

      <mesh ref={arcRef} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[2.25, 0.01, 8, 120, Math.PI]} />
        <meshBasicMaterial color={initialPalette.arc} transparent opacity={0} />
      </mesh>

      <mesh ref={ringMainRef} rotation={[1.18, 0.22, 0]}>
        <torusGeometry args={[1.82, 0.01, 8, 160]} />
        <meshBasicMaterial color={initialPalette.ring} transparent opacity={0.38} />
      </mesh>

      <group ref={ringHaloRef} scale={0.001}>
        {haloIndices.map((idx) => (
          <mesh key={idx} rotation={[0.72, 0, idx * 0.18]}>
            <torusGeometry args={[1.0 + (idx % 3) * 0.12, 0.011, 8, 96]} />
            <meshBasicMaterial
              color={idx === 10 ? initialPalette.knot : initialPalette.wire}
              transparent
              opacity={idx === 10 ? 0.65 : 0.32}
            />
          </mesh>
        ))}
      </group>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={initialPalette.particle}
          size={0.026}
          sizeAttenuation
          transparent
          opacity={0.48}
        />
      </points>
    </group>
  )
}

export function ScrollCoreScene({
  routeBias = -1,
  theme = 'dark',
}: {
  routeBias?: number
  theme?: ThemeMode
}) {
  const scrollRef = useRef(0)
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollRef.current = clamp01(window.scrollY / maxScroll)
    }
    const updatePointer = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('mousemove', updatePointer, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('mousemove', updatePointer)
    }
  }, [])

  return (
    <div className="scroll-core-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.8], fov: 36 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.68} color="#dbe8ed" />
        <directionalLight position={[5, 6, 6]} intensity={1.7} color="#edf3f4" />
        <directionalLight position={[-4, -2, 3]} intensity={0.85} color="#587f8d" />
        <pointLight position={[2, 3, -2]} intensity={0.9} color="#d7a28c" />
        <CoreRig scrollRef={scrollRef} pointerRef={pointerRef} routeBias={routeBias} theme={theme} />
      </Canvas>
    </div>
  )
}
