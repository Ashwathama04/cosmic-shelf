"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { games, type Game } from "@/data/games"
import { AsteroidDodger } from "@/components/games/asteroid-dodger"
import { Heart } from "lucide-react"

export default function GamesPage() {
  const router = useRouter()
  const [selectedGame, setSelectedGame] = useState<Game | null>(null)

  return (
    <section className="py-16 lg:py-24" aria-labelledby="games-page">
      <div className="max-w-7xl mx-auto">

        <h2 id="games-page" className="text-4xl font-bold text-[var(--cosmic-foreground)] mb-8">
          Worlds Built by the Admin
        </h2>

        {/* Game cards grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {games.map((game) => (
            <div
              key={game.id}
              className="group round-xl p-6 bg-[var(--cosmic-deep)] border border-[var(--cosmic-cyan)]/10 hover:border-[var(--cosmic-gold)]/30 transition-colors cursor-pointer"
            >
              <div
                className="aspect-square w-full rounded-xl mb-4 overflow-hidden"
                style={{ background: "var(--cosmic-indigo)" }}
              >
                <img
                  src={game.cover}
                  alt={game.title}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              </div>
              <h3 className="text-base font-medium text-[var(--cosmic-foreground)] group-hover:text-[var(--cosmic-gold)] transition-colors mb-2">
                {game.title}
              </h3>
              <p className="text-sm text-[var(--cosmic-muted)] line-clamp-2">
                {game.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {game.technologyTags?.map((tag) => (
                  <span
                    key={tag}
                    className={`inline-flex items-center rounded-md px-2 py-1 text-xxs font-medium text-[var(--cosmic-foreground)] bg-[var(--cosmic-indigo)]/20`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-[var(--cosmic-cyan)]/10">
                <span className="text-xs text-[var(--cosmic-muted)]">Genre: {game.genre}</span>
                <span className="text-xs text-[var(--cosmic-muted)]">Platform: {game.platform}</span>
                <span className="text-xs text-[var(--cosmic-gold)]">
                  Status: {game.status}
                </span>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  className="flex-1 py-2 rounded-md bg-[var(--cosmic-gold)] text-[var(--cosmic-deep)] font-medium hover:bg-[var(--cosmic-amber)] transition-colors"
                  onClick={() => setSelectedGame(game)}
                >
                  View Game
                </button>
                <button
                  className="flex-1 py-2 rounded-md bg-[var(--cosmic-deep)] text-[var(--cosmic-gold)] font-medium hover:bg-[var(--cosmic-amber)] transition-colors"
                >
                  Play Demo
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Selected game details (modal-like) */}
        {selectedGame && (
          <div
  role="dialog"
  aria-modal="true"
  aria-label="Game dialog"
>
            <div
              className="bg-[var(--cosmic-deep)] rounded-2xl p-8 max-w-md w-full transform scale-95"
              role="dialog"
              aria-label={`Game: ${selectedGame.title}`}
            >
              <button
                onClick={() => setSelectedGame(null)}
                className="absolute top-4 right-4 rounded-full bg-[var(--cosmic-indigo)]/20 p-1 hover:bg-[var(--cosmic-cyan)]/30 transition-colors"
                aria-label="Close"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <div className="aspect-square w-full rounded-xl mb-4 overflow-hidden" style={{ background: "var(--cosmic-indigo)" }}>
                <img
                  src={selectedGame.cover}
                  alt={selectedGame.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-[var(--cosmic-foreground)] mb-2">
                {selectedGame.title}
              </h3>
              <p className="text-[var(--cosmic-muted)] mb-4">
                {selectedGame.description}
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm mb-6">
                <div>
                  <span className="font-medium text-[var(--cosmic-foreground)]">Genre:</span>
                  <span>{selectedGame.genre}</span>
                </div>
                <div>
                  <span className="font-medium text-[var(--cosmic-foreground)]">Platform:</span>
                  <span>{selectedGame.platform}</span>
                </div>
                <div>
                  <span className="font-medium text-[var(--cosmic-foreground)]">Status:</span>
                  <span className="text-[var(--cosmic-gold)]">{selectedGame.status}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedGame(null)}
                className="w-full py-3 rounded-md bg-[var(--cosmic-gold)] text-[var(--cosmic-deep)] font-medium hover:bg-[var(--cosmic-amber)] transition-colors mt-4"
                aria-label="Close game details"
              >
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  )
}