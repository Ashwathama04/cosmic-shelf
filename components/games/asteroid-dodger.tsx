"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"

type Asteroid = {
  x: number
  y: number
  size: number
  speed: number
}

type Particle = {
  x: number
  y: number
  size: number
  speed: number
  color: string
}

type Bullet = {
  x: number
  y: number
  width: number
  height: number
  speed: number
}

type Ship = {
  x: number
  y: number
  width: number
  height: number
  speed: number
}

type InputKeys = {
  left: boolean
  right: boolean
  up: boolean
  down: boolean
  shoot: boolean
}

const ASTEROID_COUNT = 8
const SHIP_SIZE = 38
const SHOOT_COOLDOWN = 220

function createAsteroid(canvasWidth: number, canvasHeight: number): Asteroid {
  const size = 22 + Math.random() * 30

  return {
    x: Math.random() * Math.max(1, canvasWidth - size),
    y: -(Math.random() * canvasHeight + size),
    size,
    speed: 110 + Math.random() * 130,
  }
}

function createBackgroundParticles(
  count: number,
  canvasWidth: number,
  canvasHeight: number,
): Particle[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    size: 0.7 + Math.random() * 1.8,
    speed: 12 + Math.random() * 30,
    color: Math.random() > 0.75 ? "#fde68a" : "#bae6fd",
  }))
}

function rectanglesOverlap(
  first: { x: number; y: number; width: number; height: number },
  second: { x: number; y: number; width: number; height: number },
) {
  return (
    first.x < second.x + second.width &&
    first.x + first.width > second.x &&
    first.y < second.y + second.height &&
    first.y + first.height > second.y
  )
}

export function AsteroidDodger() {
  const router = useRouter()
  const reducedMotion = useReducedMotion()

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number | null>(null)
  const previousTimeRef = useRef<number | null>(null)
  const scoreRef = useRef(0)
  const lastShotTimeRef = useRef(0)
  const gameOverRef = useRef(false)
  const pausedRef = useRef(false)

  const shipRef = useRef<Ship>({
    x: 0,
    y: 0,
    width: SHIP_SIZE,
    height: SHIP_SIZE,
    speed: 320,
  })

  const asteroidsRef = useRef<Asteroid[]>([])
  const particlesRef = useRef<Particle[]>([])
  const bulletsRef = useRef<Bullet[]>([])

  const keysRef = useRef<InputKeys>({
    left: false,
    right: false,
    up: false,
    down: false,
    shoot: false,
  })

  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [paused, setPaused] = useState(false)
  const [canvasReady, setCanvasReady] = useState(false)

  const particleCount = reducedMotion ? 35 : 100

  const initialiseGame = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    shipRef.current = {
      x: canvas.width / 2 - SHIP_SIZE / 2,
      y: Math.max(10, canvas.height - SHIP_SIZE - 30),
      width: SHIP_SIZE,
      height: SHIP_SIZE,
      speed: reducedMotion ? 260 : 320,
    }

    asteroidsRef.current = Array.from(
      { length: reducedMotion ? 5 : ASTEROID_COUNT },
      () => createAsteroid(canvas.width, canvas.height),
    )

    particlesRef.current = createBackgroundParticles(
      particleCount,
      canvas.width,
      canvas.height,
    )

    bulletsRef.current = []
    scoreRef.current = 0
    lastShotTimeRef.current = 0
    previousTimeRef.current = null
    gameOverRef.current = false
    pausedRef.current = false

    keysRef.current = {
      left: false,
      right: false,
      up: false,
      down: false,
      shoot: false,
    }

    setScore(0)
    setGameOver(false)
    setPaused(false)
  }, [particleCount, reducedMotion])

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    const container = containerRef.current

    if (!canvas || !container) return

    const bounds = container.getBoundingClientRect()
    const nextWidth = Math.max(320, Math.floor(bounds.width))
    const nextHeight = Math.max(
      480,
      Math.min(Math.floor(window.innerHeight * 0.78), 760),
    )

    canvas.width = nextWidth
    canvas.height = nextHeight

    shipRef.current.x = Math.min(
      Math.max(0, shipRef.current.x),
      canvas.width - shipRef.current.width,
    )

    shipRef.current.y = Math.min(
      Math.max(0, shipRef.current.y),
      canvas.height - shipRef.current.height,
    )

    if (particlesRef.current.length === 0) {
      particlesRef.current = createBackgroundParticles(
        particleCount,
        canvas.width,
        canvas.height,
      )
    }

    setCanvasReady(true)
  }, [particleCount])

  const endGame = useCallback(() => {
    if (gameOverRef.current) return

    gameOverRef.current = true
    pausedRef.current = false
    setGameOver(true)
    setPaused(false)
  }, [])

  const updateGame = useCallback(
    (deltaSeconds: number, currentTime: number) => {
      const canvas = canvasRef.current
      if (!canvas) return

      const ship = shipRef.current
      const movement = ship.speed * deltaSeconds

      if (keysRef.current.left) {
        ship.x -= movement
      }

      if (keysRef.current.right) {
        ship.x += movement
      }

      if (keysRef.current.up) {
        ship.y -= movement
      }

      if (keysRef.current.down) {
        ship.y += movement
      }

      ship.x = Math.max(0, Math.min(canvas.width - ship.width, ship.x))
      ship.y = Math.max(0, Math.min(canvas.height - ship.height, ship.y))

      if (
        keysRef.current.shoot &&
        currentTime - lastShotTimeRef.current >= SHOOT_COOLDOWN
      ) {
        bulletsRef.current.push({
          x: ship.x + ship.width / 2 - 2,
          y: ship.y - 12,
          width: 4,
          height: 14,
          speed: 520,
        })

        lastShotTimeRef.current = currentTime
      }

      particlesRef.current.forEach((particle) => {
        particle.y += particle.speed * deltaSeconds

        if (particle.y > canvas.height + particle.size) {
          particle.y = -particle.size
          particle.x = Math.random() * canvas.width
        }
      })

      bulletsRef.current.forEach((bullet) => {
        bullet.y -= bullet.speed * deltaSeconds
      })

      bulletsRef.current = bulletsRef.current.filter(
        (bullet) => bullet.y + bullet.height > 0,
      )

      asteroidsRef.current.forEach((asteroid) => {
        asteroid.y += asteroid.speed * deltaSeconds

        if (asteroid.y > canvas.height + asteroid.size) {
          const replacement = createAsteroid(canvas.width, canvas.height)

          asteroid.x = replacement.x
          asteroid.y = -replacement.size
          asteroid.size = replacement.size
          asteroid.speed = replacement.speed

          scoreRef.current += 10
          setScore(scoreRef.current)
        }
      })

      for (const asteroid of asteroidsRef.current) {
        if (
          rectanglesOverlap(ship, {
            x: asteroid.x,
            y: asteroid.y,
            width: asteroid.size,
            height: asteroid.size,
          })
        ) {
          endGame()
          return
        }
      }

      const destroyedAsteroidIndexes = new Set<number>()
      const usedBulletIndexes = new Set<number>()

      bulletsRef.current.forEach((bullet, bulletIndex) => {
        asteroidsRef.current.forEach((asteroid, asteroidIndex) => {
          if (
            destroyedAsteroidIndexes.has(asteroidIndex) ||
            usedBulletIndexes.has(bulletIndex)
          ) {
            return
          }

          if (
            rectanglesOverlap(bullet, {
              x: asteroid.x,
              y: asteroid.y,
              width: asteroid.size,
              height: asteroid.size,
            })
          ) {
            destroyedAsteroidIndexes.add(asteroidIndex)
            usedBulletIndexes.add(bulletIndex)
          }
        })
      })

      if (destroyedAsteroidIndexes.size > 0) {
        asteroidsRef.current = asteroidsRef.current.map(
          (asteroid, index) => {
            if (!destroyedAsteroidIndexes.has(index)) {
              return asteroid
            }

            return createAsteroid(canvas.width, canvas.height)
          },
        )

        bulletsRef.current = bulletsRef.current.filter(
          (_, index) => !usedBulletIndexes.has(index),
        )

        scoreRef.current += destroyedAsteroidIndexes.size * 25
        setScore(scoreRef.current)
      }
    },
    [endGame],
  )

  const drawGame = useCallback((context: CanvasRenderingContext2D) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const background = context.createLinearGradient(0, 0, 0, canvas.height)
    background.addColorStop(0, "#05051a")
    background.addColorStop(0.55, "#09092c")
    background.addColorStop(1, "#02020b")

    context.fillStyle = background
    context.fillRect(0, 0, canvas.width, canvas.height)

    particlesRef.current.forEach((particle) => {
      context.beginPath()
      context.fillStyle = particle.color
      context.globalAlpha = 0.45 + particle.size / 4
      context.arc(
        particle.x,
        particle.y,
        particle.size,
        0,
        Math.PI * 2,
      )
      context.fill()
    })

    context.globalAlpha = 1

    bulletsRef.current.forEach((bullet) => {
      context.fillStyle = "#67e8f9"
      context.shadowColor = "#67e8f9"
      context.shadowBlur = 10
      context.fillRect(
        bullet.x,
        bullet.y,
        bullet.width,
        bullet.height,
      )
    })

    context.shadowBlur = 0

    asteroidsRef.current.forEach((asteroid) => {
      const centerX = asteroid.x + asteroid.size / 2
      const centerY = asteroid.y + asteroid.size / 2
      const radius = asteroid.size / 2

      context.beginPath()
      context.fillStyle = "#b08968"
      context.strokeStyle = "#e8c1a7"
      context.lineWidth = 2
      context.arc(centerX, centerY, radius, 0, Math.PI * 2)
      context.fill()
      context.stroke()

      context.beginPath()
      context.fillStyle = "#7f5539"
      context.arc(
        centerX - radius * 0.25,
        centerY - radius * 0.15,
        radius * 0.2,
        0,
        Math.PI * 2,
      )
      context.fill()

      context.beginPath()
      context.arc(
        centerX + radius * 0.2,
        centerY + radius * 0.25,
        radius * 0.14,
        0,
        Math.PI * 2,
      )
      context.fill()
    })

    const ship = shipRef.current

    context.save()
    context.translate(ship.x, ship.y)

    context.beginPath()
    context.fillStyle = "#fde047"
    context.strokeStyle = "#fff7ae"
    context.lineWidth = 2
    context.moveTo(ship.width / 2, 0)
    context.lineTo(0, ship.height)
    context.lineTo(ship.width / 2, ship.height * 0.76)
    context.lineTo(ship.width, ship.height)
    context.closePath()
    context.fill()
    context.stroke()

    context.beginPath()
    context.fillStyle = "#67e8f9"
    context.arc(
      ship.width / 2,
      ship.height * 0.48,
      ship.width * 0.12,
      0,
      Math.PI * 2,
    )
    context.fill()

    if (!gameOverRef.current && !pausedRef.current) {
      context.beginPath()
      context.fillStyle = "#fb7185"
      context.moveTo(ship.width * 0.38, ship.height * 0.82)
      context.lineTo(ship.width / 2, ship.height + 12)
      context.lineTo(ship.width * 0.62, ship.height * 0.82)
      context.closePath()
      context.fill()
    }

    context.restore()
  }, [])

  const restartGame = useCallback(() => {
    initialiseGame()
  }, [initialiseGame])

  const togglePause = useCallback(() => {
    if (gameOverRef.current) return

    setPaused((currentPaused) => {
      const nextPaused = !currentPaused
      pausedRef.current = nextPaused
      previousTimeRef.current = null
      return nextPaused
    })
  }, [])

  useEffect(() => {
    resizeCanvas()
    initialiseGame()

    window.addEventListener("resize", resizeCanvas)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [initialiseGame, resizeCanvas])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const controlledKeys = [
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        " ",
      ]

      if (controlledKeys.includes(event.key)) {
        event.preventDefault()
      }

      switch (event.key) {
        case "ArrowLeft":
        case "a":
        case "A":
          keysRef.current.left = true
          break

        case "ArrowRight":
        case "d":
        case "D":
          keysRef.current.right = true
          break

        case "ArrowUp":
        case "w":
        case "W":
          keysRef.current.up = true
          break

        case "ArrowDown":
        case "s":
        case "S":
          keysRef.current.down = true
          break

        case " ":
          keysRef.current.shoot = true
          break

        case "Escape":
        case "p":
        case "P":
          togglePause()
          break

        case "r":
        case "R":
          if (gameOverRef.current) {
            restartGame()
          }
          break
      }
    }

    function handleKeyUp(event: KeyboardEvent) {
      switch (event.key) {
        case "ArrowLeft":
        case "a":
        case "A":
          keysRef.current.left = false
          break

        case "ArrowRight":
        case "d":
        case "D":
          keysRef.current.right = false
          break

        case "ArrowUp":
        case "w":
        case "W":
          keysRef.current.up = false
          break

        case "ArrowDown":
        case "s":
        case "S":
          keysRef.current.down = false
          break

        case " ":
          keysRef.current.shoot = false
          break
      }
    }

    function handleVisibilityChange() {
      if (document.hidden && !gameOverRef.current) {
        pausedRef.current = true
        previousTimeRef.current = null
        setPaused(true)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)
    document.addEventListener("visibilitychange", handleVisibilityChange)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      )
    }
  }, [restartGame, togglePause])

  useEffect(() => {
    function gameLoop(currentTime: number) {
      const canvas = canvasRef.current
      const context = canvas?.getContext("2d")

      if (!canvas || !context) {
        animationFrameRef.current = window.requestAnimationFrame(gameLoop)
        return
      }

      if (previousTimeRef.current === null) {
        previousTimeRef.current = currentTime
      }

      const elapsedMilliseconds =
        currentTime - previousTimeRef.current

      previousTimeRef.current = currentTime

      const deltaSeconds = Math.min(
        elapsedMilliseconds / 1000,
        0.05,
      )

      if (!pausedRef.current && !gameOverRef.current) {
        updateGame(deltaSeconds, currentTime)
      }

      drawGame(context)

      animationFrameRef.current = window.requestAnimationFrame(gameLoop)
    }

    animationFrameRef.current = window.requestAnimationFrame(gameLoop)

    return () => {
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current)
      }

      animationFrameRef.current = null
    }
  }, [drawGame, updateGame])

  function setMovementKey(
    direction: "left" | "right" | "up" | "down",
    pressed: boolean,
  ) {
    keysRef.current[direction] = pressed
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 text-slate-100">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Asteroid Dodger
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Arrow keys or WASD to move • Space to shoot • Esc to pause
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div
            className="rounded-xl border border-cyan-300/15 bg-slate-950/70 px-4 py-2 font-semibold text-amber-300"
            aria-live="polite"
          >
            Score: {score}
          </div>

          <button
            type="button"
            onClick={togglePause}
            disabled={gameOver}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-300/20 bg-slate-950/70 px-4 py-2 font-medium text-cyan-200 transition hover:bg-cyan-300/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {paused ? (
              <>
                <Play className="h-4 w-4" />
                Resume
              </>
            ) : (
              <>
                <Pause className="h-4 w-4" />
                Pause
              </>
            )}
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-2xl border border-cyan-300/20 bg-[#05051a] shadow-2xl shadow-cyan-950/20"
      >
        <canvas
          ref={canvasRef}
          className="block h-auto w-full touch-none"
          aria-label="Asteroid Dodger game. Move the spacecraft, avoid asteroids and shoot using the controls."
        />

        {!canvasReady && (
          <div className="absolute inset-0 flex min-h-[480px] items-center justify-center bg-[#05051a] text-slate-400">
            Loading game…
          </div>
        )}

        {paused && !gameOver && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
            <div className="text-center">
              <Pause className="mx-auto h-12 w-12 text-amber-300" />

              <h2 className="mt-4 text-3xl font-bold text-white">
                Game Paused
              </h2>

              <button
                type="button"
                onClick={togglePause}
                className="mt-6 rounded-xl bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Resume Game
              </button>
            </div>
          </div>
        )}

        {gameOver && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-slate-950/90 px-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="game-over-title"
          >
            <div className="w-full max-w-sm rounded-2xl border border-red-300/20 bg-slate-950/90 p-7 text-center">
              <h2
                id="game-over-title"
                className="text-3xl font-bold text-amber-300"
              >
                Game Over
              </h2>

              <p className="mt-4 text-slate-300">
                Final Score:{" "}
                <strong className="text-white">{score}</strong>
              </p>

              <div className="mt-7 grid gap-3">
                <button
                  type="button"
                  onClick={restartGame}
                  className="rounded-xl bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
                >
                  Play Again
                </button>

                <button
                  type="button"
                  onClick={() => router.push("/games")}
                  className="rounded-xl border border-cyan-300/20 px-6 py-3 font-semibold text-cyan-200 transition hover:bg-cyan-300/10"
                >
                  Return to Games
                </button>
              </div>
            </div>
          </div>
        )}

        {reducedMotion && (
          <p className="pointer-events-none absolute left-3 top-3 rounded-lg bg-black/60 px-3 py-1.5 text-xs text-slate-300">
            Reduced-motion mode
          </p>
        )}
      </div>

      <div className="mt-5 grid grid-cols-[repeat(3,56px)] justify-center gap-2 sm:hidden">
        <span />

        <ControlButton
          label="Move up"
          onPress={() => setMovementKey("up", true)}
          onRelease={() => setMovementKey("up", false)}
        >
          <ArrowUp className="h-5 w-5" />
        </ControlButton>

        <span />

        <ControlButton
          label="Move left"
          onPress={() => setMovementKey("left", true)}
          onRelease={() => setMovementKey("left", false)}
        >
          <ArrowLeft className="h-5 w-5" />
        </ControlButton>

        <ControlButton
          label="Move down"
          onPress={() => setMovementKey("down", true)}
          onRelease={() => setMovementKey("down", false)}
        >
          <ArrowDown className="h-5 w-5" />
        </ControlButton>

        <ControlButton
          label="Move right"
          onPress={() => setMovementKey("right", true)}
          onRelease={() => setMovementKey("right", false)}
        >
          <ArrowRight className="h-5 w-5" />
        </ControlButton>

        <button
          type="button"
          onPointerDown={() => {
            keysRef.current.shoot = true
          }}
          onPointerUp={() => {
            keysRef.current.shoot = false
          }}
          onPointerCancel={() => {
            keysRef.current.shoot = false
          }}
          onPointerLeave={() => {
            keysRef.current.shoot = false
          }}
          className="col-span-3 mt-2 min-h-12 rounded-xl bg-amber-300 px-5 py-3 font-semibold text-slate-950"
        >
          Fire
        </button>
      </div>
    </section>
  )
}

function ControlButton({
  label,
  onPress,
  onRelease,
  children,
}: {
  label: string
  onPress: () => void
  onRelease: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(event) => {
        event.preventDefault()
        onPress()
      }}
      onPointerUp={onRelease}
      onPointerCancel={onRelease}
      onPointerLeave={onRelease}
      className="flex h-14 w-14 touch-none items-center justify-center rounded-xl border border-cyan-300/20 bg-slate-950/80 text-cyan-200 active:bg-cyan-300/20"
    >
      {children}
    </button>
  )
}

export default AsteroidDodger