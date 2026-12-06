"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { Canvas, useFrame } from "@react-three/fiber"
import { Html, OrbitControls, Stars } from "@react-three/drei"
import { useRouter } from "next/navigation"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

type PlanetData = {
  name: string
  distance: number
  size: number
  color: string
  orbitSpeed: number
  spinSpeed: number
  route: string
  hasRing?: boolean
}

const PLANETS: PlanetData[] = [
  {
    name: "Mercury",
    distance: 2.4,
    size: 0.22,
    color: "#a8a29e",
    orbitSpeed: 0.42,
    spinSpeed: 0.6,
    route: "/portfolio",
  },
  {
    name: "Venus",
    distance: 3.2,
    size: 0.34,
    color: "#f59e0b",
    orbitSpeed: 0.34,
    spinSpeed: 0.5,
    route: "/shop?category=novels",
  },
  {
    name: "Earth",
    distance: 4.2,
    size: 0.38,
    color: "#3b82f6",
    orbitSpeed: 0.28,
    spinSpeed: 0.8,
    route: "/shop",
  },
  {
    name: "Mars",
    distance: 5.2,
    size: 0.29,
    color: "#ef4444",
    orbitSpeed: 0.23,
    spinSpeed: 0.7,
    route: "/games",
  },
  {
    name: "Jupiter",
    distance: 6.6,
    size: 0.82,
    color: "#d6a66f",
    orbitSpeed: 0.16,
    spinSpeed: 0.9,
    route: "/software-development",
  },
  {
    name: "Saturn",
    distance: 8.2,
    size: 0.68,
    color: "#eab308",
    orbitSpeed: 0.12,
    spinSpeed: 0.65,
    route: "/shop?category=astrology",
    hasRing: true,
  },
  {
    name: "Uranus",
    distance: 9.7,
    size: 0.48,
    color: "#67e8f9",
    orbitSpeed: 0.09,
    spinSpeed: 0.5,
    route: "/account",
  },
  {
    name: "Neptune",
    distance: 11.1,
    size: 0.47,
    color: "#2563eb",
    orbitSpeed: 0.07,
    spinSpeed: 0.48,
    route: "/contact",
  },
]

type PlanetProps = {
  planet: PlanetData
  startAngle: number
  animationPaused: boolean
  onSelect: (route: string) => void
}

/**
 * Animated glowing sun.
 */
function Sun({ animationPaused }: { animationPaused: boolean }) {
  const glowRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!glowRef.current || animationPaused) return

    const scale = 1 + Math.sin(clock.elapsedTime * 1.5) * 0.04
    glowRef.current.scale.setScalar(scale)
  })

  return (
    <group>
      <mesh>
        <sphereGeometry args={[1.05, 48, 48]} />
        <meshBasicMaterial color="#ffd166" />
      </mesh>

      <mesh ref={glowRef}>
        <sphereGeometry args={[1.35, 40, 40]} />
        <meshBasicMaterial
          color="#ffb703"
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </mesh>

      <pointLight
        color="#ffd166"
        intensity={120}
        distance={50}
        decay={2}
      />
    </group>
  )
}

/**
 * Thin circular line showing a planet's orbit.
 */
function OrbitLine({ radius }: { radius: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.012, radius + 0.012, 160]} />
      <meshBasicMaterial
        color="#67e8f9"
        transparent
        opacity={0.16}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}

/**
 * A planet together with its orbit animation, label and optional ring.
 */
function Planet({
  planet,
  startAngle,
  animationPaused,
  onSelect,
}: PlanetProps) {
  const orbitRef = useRef<THREE.Group>(null)
  const planetRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((_, delta) => {
    if (animationPaused) return

    // Prevent a large animation jump after returning to the tab.
    const safeDelta = Math.min(delta, 0.05)

    if (orbitRef.current) {
      orbitRef.current.rotation.y += planet.orbitSpeed * safeDelta
    }

    if (planetRef.current) {
      planetRef.current.rotation.y += planet.spinSpeed * safeDelta
    }
  })

  useEffect(() => {
    if (!hovered) return

    const previousCursor = document.body.style.cursor
    document.body.style.cursor = "pointer"

    return () => {
      document.body.style.cursor = previousCursor
    }
  }, [hovered])

  return (
    <group ref={orbitRef} rotation={[0, startAngle, 0]}>
      <group position={[planet.distance, 0, 0]}>
        <mesh
          ref={planetRef}
          onClick={(event) => {
            event.stopPropagation()
            onSelect(planet.route)
          }}
          onPointerOver={(event) => {
            event.stopPropagation()
            setHovered(true)
          }}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[planet.size, 32, 32]} />
          <meshStandardMaterial
            color={planet.color}
            roughness={0.72}
            metalness={0.08}
            emissive={planet.color}
            emissiveIntensity={hovered ? 0.4 : 0.06}
          />
        </mesh>

        {planet.hasRing && (
          <mesh rotation={[-Math.PI / 2 + 0.25, 0, 0]}>
            <ringGeometry
              args={[
                planet.size * 1.35,
                planet.size * 2.15,
                96,
              ]}
            />
            <meshBasicMaterial
              color="#fde68a"
              transparent
              opacity={0.55}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        )}

        {hovered && (
          <Html
            center
            position={[0, planet.size + 0.45, 0]}
            distanceFactor={11}
            zIndexRange={[20, 0]}
          >
            <button
              type="button"
              className="whitespace-nowrap rounded-md border border-white/20 bg-black/85 px-3 py-1.5 text-xs font-semibold text-white shadow-lg"
              onClick={(event) => {
                event.stopPropagation()
                onSelect(planet.route)
              }}
            >
              {planet.name}
            </button>
          </Html>
        )}
      </group>
    </group>
  )
}

type SolarSystemSceneProps = {
  animationPaused: boolean
  onPlanetSelect: (route: string) => void
}

/**
 * Everything rendered inside React Three Fiber's Canvas.
 */
function SolarSystemScene({
  animationPaused,
  onPlanetSelect,
}: SolarSystemSceneProps) {
  return (
    <>
      <ambientLight intensity={0.45} />

      <hemisphereLight
        args={["#7dd3fc", "#120726", 0.65]}
      />

      <Stars
        radius={70}
        depth={45}
        count={2800}
        factor={3}
        saturation={0.15}
        fade
        speed={animationPaused ? 0 : 0.5}
      />

      <Sun animationPaused={animationPaused} />

      {PLANETS.map((planet) => (
        <OrbitLine
          key={`orbit-${planet.name}`}
          radius={planet.distance}
        />
      ))}

      {PLANETS.map((planet, index) => (
        <Planet
          key={planet.name}
          planet={planet}
          startAngle={(index / PLANETS.length) * Math.PI * 2}
          animationPaused={animationPaused}
          onSelect={onPlanetSelect}
        />
      ))}

      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom
        minDistance={10}
        maxDistance={25}
        autoRotate={!animationPaused}
        autoRotateSpeed={0.2}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.8}
      />
    </>
  )
}

/**
 * CSS-only background used while WebGL is unavailable or motion is reduced.
 */
function StaticSpaceBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(88,28,135,0.45),transparent_32%),radial-gradient(circle_at_15%_20%,rgba(14,165,233,0.2),transparent_25%),linear-gradient(180deg,#080719_0%,#02020b_100%)]" />

      <div className="absolute inset-0 opacity-80 [background-image:radial-gradient(1px_1px_at_10%_20%,white,transparent),radial-gradient(1px_1px_at_25%_70%,#67e8f9,transparent),radial-gradient(1px_1px_at_45%_35%,white,transparent),radial-gradient(1.5px_1.5px_at_65%_15%,#fde68a,transparent),radial-gradient(1px_1px_at_80%_75%,white,transparent),radial-gradient(1px_1px_at_92%_40%,#67e8f9,transparent)] [background-size:260px_260px]" />

      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/20 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_70px_rgba(251,191,36,0.65)]" />
    </div>
  )
}

export default function SolarSystemHero() {
  const router = useRouter()
  const reducedMotion = useReducedMotion()

  const [webglSupported, setWebglSupported] = useState<
    boolean | null
  >(null)
  const [tabHidden, setTabHidden] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas")
      const context =
        canvas.getContext("webgl2") ??
        canvas.getContext("webgl")

      setWebglSupported(Boolean(context))
    } catch {
      setWebglSupported(false)
    }
  }, [])

  useEffect(() => {
    const handleVisibilityChange = () => {
      setTabHidden(document.hidden)
    }

    handleVisibilityChange()

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange,
    )

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      )
    }
  }, [])

  const showThreeDimensionalScene =
    webglSupported === true && !reducedMotion

  const handlePlanetSelect = (route: string) => {
    router.push(route)
  }

  return (
    <section className="relative min-h-[90vh] w-full overflow-hidden bg-[#02020b]">
      <div className="absolute inset-0">
        {showThreeDimensionalScene ? (
          <Canvas
            dpr={[1, 1.75]}
            camera={{
              position: [0, 7, 17],
              fov: 50,
              near: 0.1,
              far: 150,
            }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            onCreated={({ gl }) => {
              gl.setClearColor("#02020b", 1)
              setSceneReady(true)
            }}
            fallback={<StaticSpaceBackground />}
          >
            <SolarSystemScene
              animationPaused={tabHidden}
              onPlanetSelect={handlePlanetSelect}
            />
          </Canvas>
        ) : (
          <StaticSpaceBackground />
        )}
      </div>

      {showThreeDimensionalScene && !sceneReady && (
        <div
          className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center bg-[#02020b]"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
            Loading cosmic universe…
          </div>
        </div>
      )}

      <div className="pointer-events-none relative z-10 flex min-h-[90vh] items-center justify-center px-4 py-24 sm:px-6">
        <div className="pointer-events-auto w-full max-w-2xl rounded-3xl border border-cyan-200/20 bg-slate-950/55 p-6 text-center shadow-2xl shadow-cyan-950/30 backdrop-blur-md sm:p-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Stories • Stars • Software
          </p>

          <h1 className="mb-5 text-3xl font-bold leading-tight text-amber-300 sm:text-5xl lg:text-6xl">
            Enter a universe built from stories, stars and code.
          </h1>

          <p className="mx-auto mb-7 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
            Explore books, discover original games, and turn
            ambitious software ideas into working products.
          </p>

          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => router.push("/shop")}
              className="rounded-xl bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition duration-200 hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Explore the Book Universe
            </button>

            <button
              type="button"
              onClick={() => router.push("/portfolio")}
              className="rounded-xl border border-cyan-200/30 bg-slate-950/50 px-6 py-3 font-semibold text-cyan-100 transition duration-200 hover:border-cyan-200/60 hover:bg-cyan-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              View Admin Creations
            </button>
          </div>

          {showThreeDimensionalScene && (
            <p className="mt-6 text-xs tracking-wide text-slate-400">
              Drag to explore • Scroll to zoom • Select a planet to
              travel
            </p>
          )}

          {reducedMotion && (
            <p className="mt-6 text-xs text-slate-400">
              The static view is active because reduced motion is
              enabled on this device.
            </p>
          )}

          {webglSupported === false && (
            <p className="mt-6 text-xs text-slate-400">
              Your browser is showing the lightweight space view
              because WebGL is unavailable.
            </p>
          )}
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-xs text-slate-400"
        aria-label="Current journey position"
      >
        <span className="h-2 w-2 rounded-full bg-amber-300" />
        <span className="h-2 w-2 rounded-full bg-cyan-300" />
        <span className="h-2 w-2 rounded-full bg-amber-300/40" />
        <span>Journey begins here</span>
      </div>
    </section>
  )
}