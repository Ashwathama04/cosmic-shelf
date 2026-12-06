"use client"

import Link from "next/link"
import { FormEvent, useState } from "react"
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Gamepad2,
  Heart,
  Laptop,
  Microscope,
  NotebookPen,
  ShieldCheck,
  Sparkles,
  Star,
  Tags,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react"

import SolarSystemHero from "@/components/three/solar-system-hero"

type Book = {
  id: string
  slug: string
  title: string
  author: string
  category: string
  description: string
  price: number
  rating: number
  coverGradient: string
}

type CategoryCard = {
  name: string
  slug: string
  icon: LucideIcon
  color: string
}

type Game = {
  id: string
  slug: string
  title: string
  genre: string
  platform: string
  status: "Completed" | "Playable" | "In development"
  description: string
  technologyTags: string[]
  coverGradient: string
  playable: boolean
}

type Review = {
  id: string
  name: string
  role: string
  rating: number
  title: string
  content: string
  date: string
}

const featuredBooks: Book[] = [
  {
    id: "book-1",
    slug: "the-stardust-chronicles",
    title: "The Stardust Chronicles",
    author: "Aarav Mehta",
    category: "Science Fiction",
    description:
      "A voyage through forgotten star systems and the secrets hidden between worlds.",
    price: 499,
    rating: 4.8,
    coverGradient:
      "linear-gradient(145deg, #312e81 0%, #6d28d9 48%, #0f172a 100%)",
  },
  {
    id: "book-2",
    slug: "astro-paths",
    title: "Astro Paths",
    author: "Meera Sharma",
    category: "Astrology",
    description:
      "A practical introduction to birth charts, planetary patterns and self-reflection.",
    price: 399,
    rating: 4.6,
    coverGradient:
      "linear-gradient(145deg, #78350f 0%, #d97706 48%, #1e1b4b 100%)",
  },
  {
    id: "book-3",
    slug: "cosmic-comics",
    title: "Cosmic Comics",
    author: "Rohan Verma",
    category: "Comics",
    description:
      "Illustrated adventures featuring explorers, strange planets and cosmic mysteries.",
    price: 299,
    rating: 4.5,
    coverGradient:
      "linear-gradient(145deg, #be123c 0%, #7c3aed 50%, #172554 100%)",
  },
  {
    id: "book-4",
    slug: "stellar-poetry",
    title: "Stellar Poetry",
    author: "Ananya Rao",
    category: "Poetry",
    description:
      "Poems about distance, wonder, memory and the quiet beauty of the night sky.",
    price: 249,
    rating: 4.7,
    coverGradient:
      "linear-gradient(145deg, #164e63 0%, #0891b2 48%, #312e81 100%)",
  },
]

const categoryCards: CategoryCard[] = [
  {
    name: "Fiction",
    slug: "fiction",
    icon: BookOpen,
    color: "linear-gradient(135deg, #6366f1, #7c3aed)",
  },
  {
    name: "Novels",
    slug: "novels",
    icon: BookOpen,
    color: "linear-gradient(135deg, #a855f7, #db2777)",
  },
  {
    name: "Astrology",
    slug: "astrology",
    icon: Star,
    color: "linear-gradient(135deg, #eab308, #d97706)",
  },
  {
    name: "Spirituality",
    slug: "spirituality",
    icon: Sparkles,
    color: "linear-gradient(135deg, #22c55e, #059669)",
  },
  {
    name: "Science and Space",
    slug: "science-and-space",
    icon: Zap,
    color: "linear-gradient(135deg, #06b6d4, #2563eb)",
  },
  {
    name: "Technology",
    slug: "technology",
    icon: Microscope,
    color: "linear-gradient(135deg, #f97316, #dc2626)",
  },
  {
    name: "Programming",
    slug: "programming",
    icon: Code2,
    color: "linear-gradient(135deg, #7c3aed, #4c1d95)",
  },
  {
    name: "Comics and Manga",
    slug: "comics-and-manga",
    icon: BookOpen,
    color: "linear-gradient(135deg, #ec4899, #dc2626)",
  },
  {
    name: "Poetry",
    slug: "poetry",
    icon: NotebookPen,
    color: "linear-gradient(135deg, #f43f5e, #a21caf)",
  },
  {
    name: "Journals and Stationery",
    slug: "journals-and-stationery",
    icon: Tags,
    color: "linear-gradient(135deg, #f59e0b, #ea580c)",
  },
]

const games: Game[] = [
  {
    id: "game-1",
    slug: "stellar-garden",
    title: "Stellar Garden",
    genre: "Puzzle",
    platform: "Web",
    status: "Completed",
    description:
      "Grow unusual plants and solve environmental puzzles inside a cosmic greenhouse.",
    technologyTags: ["React", "TypeScript", "Canvas"],
    coverGradient:
      "linear-gradient(145deg, #064e3b 0%, #0f766e 45%, #312e81 100%)",
    playable: false,
  },
  {
    id: "game-2",
    slug: "quantum-portal",
    title: "Quantum Portal",
    genre: "Simulation",
    platform: "Web",
    status: "Completed",
    description:
      "Explore time, probability and alternate paths through interactive visualisations.",
    technologyTags: ["Next.js", "Three.js", "WebGL"],
    coverGradient:
      "linear-gradient(145deg, #581c87 0%, #4338ca 48%, #0f172a 100%)",
    playable: false,
  },
  {
    id: "game-3",
    slug: "asteroid-dodger",
    title: "Asteroid Dodger",
    genre: "Arcade",
    platform: "Web",
    status: "Playable",
    description:
      "Pilot a small spacecraft through increasingly dangerous asteroid fields.",
    technologyTags: ["TypeScript", "Canvas", "Web Audio"],
    coverGradient:
      "linear-gradient(145deg, #7f1d1d 0%, #c2410c 45%, #172554 100%)",
    playable: true,
  },
  {
    id: "game-4",
    slug: "star-fleet-tycoon",
    title: "Star Fleet Tycoon",
    genre: "Strategy",
    platform: "Windows",
    status: "In development",
    description:
      "Build a fleet, manage resources and establish settlements across distant systems.",
    technologyTags: ["Unity", "C#", "Blender"],
    coverGradient:
      "linear-gradient(145deg, #1e3a8a 0%, #0369a1 48%, #111827 100%)",
    playable: false,
  },
  {
    id: "game-5",
    slug: "neon-racers",
    title: "Neon Racers",
    genre: "Racing",
    platform: "Web",
    status: "Playable",
    description:
      "Race through luminous tracks suspended above futuristic cosmic cities.",
    technologyTags: ["JavaScript", "WebGL", "Three.js"],
    coverGradient:
      "linear-gradient(145deg, #831843 0%, #7e22ce 48%, #083344 100%)",
    playable: true,
  },
  {
    id: "game-6",
    slug: "orbital-miner",
    title: "Orbital Miner",
    genre: "Simulation",
    platform: "Linux",
    status: "In development",
    description:
      "Mine asteroids, upgrade equipment and manage resources in deep space.",
    technologyTags: ["Godot", "GDScript", "Linux"],
    coverGradient:
      "linear-gradient(145deg, #78350f 0%, #92400e 45%, #1e293b 100%)",
    playable: false,
  },
]

const reviews: Review[] = [
  {
    id: "review-1",
    name: "Aditi",
    role: "Demo reader",
    rating: 5,
    title: "A thoughtful collection",
    content:
      "The categories are easy to explore, and the space-inspired presentation makes browsing feel distinctive.",
    date: "Demo review",
  },
  {
    id: "review-2",
    name: "Karan",
    role: "Demo visitor",
    rating: 4,
    title: "Books and technology in one place",
    content:
      "I liked being able to move from books to games and development projects without leaving the experience.",
    date: "Demo review",
  },
  {
    id: "review-3",
    name: "Nisha",
    role: "Demo reader",
    rating: 5,
    title: "Clean and engaging",
    content:
      "The interface feels imaginative while the book information remains clear and readable.",
    date: "Demo review",
  },
]

const benefits = [
  {
    title: "Curated Collections",
    description:
      "Selected books spanning fiction, technology, astrology and creative disciplines.",
    icon: Sparkles,
    background: "linear-gradient(135deg, #312e81, #6d28d9)",
  },
  {
    title: "Books for Curious Minds",
    description:
      "Collections designed to encourage imagination, learning and new perspectives.",
    icon: Users,
    background: "linear-gradient(135deg, #155e75, #0891b2)",
  },
  {
    title: "Independent Digital Creations",
    description:
      "Original games and software experiments created by independent developers.",
    icon: ShieldCheck,
    background: "linear-gradient(135deg, #92400e, #d97706)",
  },
  {
    title: "Software Development",
    description:
      "Website, e-commerce, dashboard and custom application development services.",
    icon: Laptop,
    background: "linear-gradient(135deg, #9f1239, #7e22ce)",
  },
]

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price)
}

function Rating({ value }: { value: number }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((number) => (
        <Star
          key={number}
          aria-hidden="true"
          className={`h-4 w-4 ${
            number <= Math.round(value)
              ? "fill-amber-300 text-amber-300"
              : "text-slate-600"
          }`}
        />
      ))}
      <span className="ml-1 text-xs text-slate-400">
        {value.toFixed(1)}
      </span>
    </div>
  )
}

export default function HomePage() {
  const [wishlistedBooks, setWishlistedBooks] = useState<string[]>([])
  const [newsletterMessage, setNewsletterMessage] = useState("")
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false)

  function toggleWishlist(bookId: string) {
    setWishlistedBooks((current) =>
      current.includes(bookId)
        ? current.filter((id) => id !== bookId)
        : [...current, bookId],
    )
  }

  async function handleNewsletterSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()
    setNewsletterSubmitting(true)
    setNewsletterMessage("")

    const form = event.currentTarget
    const formData = new FormData(form)
    const email = String(formData.get("email") ?? "").trim()

    if (!email) {
      setNewsletterMessage("Please enter a valid email address.")
      setNewsletterSubmitting(false)
      return
    }

    await new Promise((resolve) => window.setTimeout(resolve, 600))

    setNewsletterMessage(
      `Thanks for joining the orbit. Demo confirmation created for ${email}.`,
    )
    setNewsletterSubmitting(false)
    form.reset()
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050510] text-slate-100">
      <SolarSystemHero />

      <section
        className="relative px-4 py-16 sm:px-6 lg:py-24"
        aria-labelledby="featured-books"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Curated discoveries
            </p>
            <h2
              id="featured-books"
              className="text-3xl font-bold text-white sm:text-4xl"
            >
              Featured Book Constellation
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredBooks.map((book) => {
              const isWishlisted = wishlistedBooks.includes(book.id)

              return (
                <article
                  key={book.id}
                  className="group overflow-hidden rounded-2xl border border-cyan-300/10 bg-slate-950/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-300/40"
                >
                  <Link
                    href={`/shop/${book.slug}`}
                    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                  >
                    <div
                      className="relative mb-5 aspect-[3/4] overflow-hidden rounded-xl"
                      style={{ background: book.coverGradient }}
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.3),transparent_20%)]" />

                      <div className="absolute inset-0 flex flex-col justify-between p-5">
                        <BookOpen className="h-8 w-8 text-white/80" />

                        <div>
                          <p className="mb-2 text-xs uppercase tracking-[0.24em] text-cyan-100/80">
                            {book.category}
                          </p>
                          <p className="text-xl font-bold leading-tight text-white">
                            {book.title}
                          </p>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-amber-300">
                      {book.title}
                    </h3>
                  </Link>

                  <p className="mt-1 text-sm text-slate-400">{book.author}</p>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-300">
                    {book.description}
                  </p>

                  <div className="mt-4">
                    <Rating value={book.rating} />
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="font-semibold text-amber-300">
                      {formatPrice(book.price)}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(book.id)}
                      className="rounded-lg border border-white/10 p-2 text-slate-300 transition hover:border-rose-300/40 hover:text-rose-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                      aria-label={
                        isWishlisted
                          ? `Remove ${book.title} from wishlist`
                          : `Add ${book.title} to wishlist`
                      }
                      aria-pressed={isWishlisted}
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          isWishlisted
                            ? "fill-rose-400 text-rose-400"
                            : ""
                        }`}
                      />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
            >
              Browse all books
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="relative border-y border-white/5 bg-indigo-950/20 px-4 py-16 sm:px-6 lg:py-24"
        aria-labelledby="shop-by-universe"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Find your next read
            </p>
            <h2
              id="shop-by-universe"
              className="text-3xl font-bold text-white sm:text-4xl"
            >
              Shop by Universe
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categoryCards.map((category) => {
              const Icon = category.icon

              return (
                <Link
                  key={category.slug}
                  href={`/shop?category=${encodeURIComponent(category.slug)}`}
                  className="group relative overflow-hidden rounded-2xl border border-cyan-300/10 bg-slate-950/65 p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-300/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ background: category.color }}
                  >
                    <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>

                  <h3 className="font-semibold text-white transition-colors group-hover:text-amber-300">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    View all {category.name.toLowerCase()}
                  </p>

                  <ArrowRight className="absolute bottom-4 right-4 h-5 w-5 translate-x-2 text-amber-300 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section
        className="relative px-4 py-16 sm:px-6 lg:py-24"
        aria-labelledby="why-cosmic"
      >
        <div className="mx-auto max-w-7xl">
          <h2
            id="why-cosmic"
            className="mb-10 text-center text-3xl font-bold text-white sm:text-4xl"
          >
            Why Cosmic Shelf
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => {
              const Icon = benefit.icon

              return (
                <article
                  key={benefit.title}
                  className="rounded-2xl border border-cyan-300/10 bg-slate-950/65 p-6 transition hover:border-amber-300/30"
                >
                  <div
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ background: benefit.background }}
                  >
                    <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-white">
                    {benefit.title}
                  </h3>

                  <p className="text-sm leading-6 text-slate-400">
                    {benefit.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section
        className="relative border-y border-white/5 bg-indigo-950/20 px-4 py-16 sm:px-6 lg:py-24"
        aria-labelledby="admin-creations"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Worlds built by the admin
            </p>
            <h2
              id="admin-creations"
              className="text-3xl font-bold text-white sm:text-4xl"
            >
              Admin Creations Preview
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {games.map((game) => (
              <article
                key={game.id}
                className="group overflow-hidden rounded-2xl border border-cyan-300/10 bg-slate-950/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-300/40"
              >
                <div
                  className="relative mb-5 aspect-video overflow-hidden rounded-xl"
                  style={{ background: game.coverGradient }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.25),transparent_24%)]" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <Gamepad2 className="h-16 w-16 text-white/75" />
                  </div>

                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {game.status}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-amber-300">
                  {game.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {game.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {game.technologyTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-indigo-500/15 px-2 py-1 text-xs font-medium text-indigo-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
                  <div>
                    <dt className="text-slate-500">Genre</dt>
                    <dd className="mt-1 text-slate-300">{game.genre}</dd>
                  </div>

                  <div>
                    <dt className="text-slate-500">Platform</dt>
                    <dd className="mt-1 text-slate-300">{game.platform}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <Link
                    href={`/games/${game.slug}`}
                    className="flex-1 rounded-lg bg-amber-300 px-4 py-2.5 text-center font-semibold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                  >
                    View Game
                  </Link>

                  {game.playable && (
                    <Link
                      href={`/games/${game.slug}?play=true`}
                      className="flex-1 rounded-lg border border-amber-300/30 px-4 py-2.5 text-center font-semibold text-amber-300 transition hover:bg-amber-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                    >
                      Play Demo
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/games"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
            >
              Explore all games
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="relative px-4 py-16 sm:px-6 lg:py-24"
        aria-labelledby="customer-reviews"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2
              id="customer-reviews"
              className="text-3xl font-bold text-white sm:text-4xl"
            >
              Demo Reviews
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              These are sample reviews for the website prototype.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl border border-cyan-300/10 bg-slate-950/65 p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-300 font-bold text-slate-950">
                    {review.name.charAt(0)}
                  </span>

                  <div>
                    <p className="font-medium text-white">{review.name}</p>
                    <p className="text-xs text-slate-500">{review.role}</p>
                  </div>
                </div>

                <Rating value={review.rating} />

                <h3 className="mb-3 mt-5 font-semibold text-white">
                  {review.title}
                </h3>

                <p className="text-sm leading-6 text-slate-400">
                  {review.content}
                </p>

                <p className="mt-5 text-xs text-slate-500">{review.date}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="relative border-y border-white/5 bg-indigo-950/20 px-4 py-16 sm:px-6 lg:py-24"
        aria-labelledby="join-orbit"
      >
        <div className="mx-auto max-w-lg">
          <div className="mb-8 text-center">
            <h2
              id="join-orbit"
              className="text-3xl font-bold text-white sm:text-4xl"
            >
              Join the Orbit
            </h2>

            <p className="mt-3 text-slate-400">
              Receive updates about books, games and software projects.
            </p>
          </div>

          <form
            className="rounded-2xl border border-cyan-300/20 bg-slate-950/70 p-6 sm:p-8"
            onSubmit={handleNewsletterSubmit}
          >
            <label
              htmlFor="newsletter-email"
              className="mb-2 block text-sm font-medium text-white"
            >
              Email address
            </label>

            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              aria-describedby="newsletter-help newsletter-message"
              className="w-full rounded-xl border border-cyan-300/20 bg-indigo-950/30 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/20"
            />

            <p
              id="newsletter-help"
              className="mt-2 text-xs text-slate-500"
            >
              Demo form only. Connect an email service before production.
            </p>

            <button
              type="submit"
              disabled={newsletterSubmitting}
              className="mt-5 w-full rounded-xl bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {newsletterSubmitting ? "Subscribing..." : "Subscribe"}
            </button>

            {newsletterMessage && (
              <div
                id="newsletter-message"
                className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-300/20 bg-emerald-400/10 p-3 text-sm text-emerald-200"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{newsletterMessage}</span>
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-cyan-300/10 bg-[#03030a] px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            <FooterColumn
              title="Shop"
              links={[
                { label: "Book Shop", href: "/shop" },
                { label: "Categories", href: "/categories" },
                { label: "Wishlist", href: "/wishlist" },
                { label: "Cart", href: "/cart" },
              ]}
            />

            <FooterColumn
              title="Portfolio"
              links={[
                { label: "Portfolio", href: "/portfolio" },
                {
                  label: "Software Development",
                  href: "/software-development",
                },
              ]}
            />

            <FooterColumn
              title="Games"
              links={[
                { label: "Admin Games", href: "/games" },
                {
                  label: "Asteroid Dodger",
                  href: "/games/asteroid-dodger",
                },
              ]}
            />

            <FooterColumn
              title="Account"
              links={[
                { label: "My Account", href: "/account" },
                { label: "Register", href: "/account/register" },
                { label: "Login", href: "/account/login" },
              ]}
            />

            <FooterColumn
              title="Support"
              links={[
                { label: "Contact", href: "/contact" },
                {
                  label: "Shipping and Returns",
                  href: "/shipping-and-returns",
                },
              ]}
            />

            <FooterColumn
              title="Policies"
              links={[
                { label: "Terms of Service", href: "/terms" },
                { label: "Privacy Policy", href: "/privacy" },
              ]}
            />
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} Cosmic Shelf. Designed and
              developed by Harsh Prajapati.
            </p>

            <a
              href="mailto:harshprajapati20022005@gmail.com"
              className="break-all text-sm text-slate-400 transition hover:text-amber-300"
            >
              harshprajapati20022005@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: Array<{ label: string; href: string }>
}) {
  return (
    <nav aria-label={`${title} footer navigation`}>
      <h2 className="mb-4 font-semibold text-amber-300">{title}</h2>

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}