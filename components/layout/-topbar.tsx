"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import {
  Menu,
  Moon,
  MoreHorizontal,
  Pause,
  Play,
  Sun,
} from "lucide-react"

type NavItem = {
  label: string
  href: string
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Book Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Admin Games", href: "/games" },
  { label: "Software Development", href: "/software-development" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Cart", href: "/cart" },
  { label: "Contact", href: "/contact" },
]

function getInitialReducedMotion() {
  if (typeof window === "undefined") {
    return false
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function TopBar() {
  const [theme, setTheme] = useState<"light" | "dark">("dark")
  const [reducedMotion, setReducedMotion] = useState(false)
  const [systemReducedMotion, setSystemReducedMotion] = useState(false)

  useEffect(() => {
    const root = document.documentElement

    root.classList.add("cosmic-dark")
    root.classList.remove("cosmic-light")

    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    )

    const syncReducedMotion = (matches: boolean) => {
      setSystemReducedMotion(matches)
      setReducedMotion(matches)
      root.dataset.reducedMotion = matches ? "true" : "false"
    }

    syncReducedMotion(mediaQuery.matches)

    const handleChange = (event: MediaQueryListEvent) => {
      syncReducedMotion(event.matches)
    }

    mediaQuery.addEventListener("change", handleChange)

    return () => {
      mediaQuery.removeEventListener("change", handleChange)
    }
  }, [])

  function toggleTheme() {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === "light" ? "dark" : "light"
      const root = document.documentElement

      root.classList.toggle("cosmic-dark", nextTheme === "dark")
      root.classList.toggle("cosmic-light", nextTheme === "light")

      return nextTheme
    })
  }

  function toggleReducedMotion() {
    setReducedMotion((currentValue) => {
      const nextValue = !currentValue
      document.documentElement.dataset.reducedMotion = nextValue
        ? "true"
        : "false"

      return nextValue
    })
  }

  function handleThreeDotMenuClick() {
    window.dispatchEvent(new CustomEvent("cosmic-sidebar-toggle"))
  }

  function handleMobileMenuClick() {
    window.dispatchEvent(new CustomEvent("cosmic-sidebar-toggle"))
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 h-16 border-b border-[var(--cosmic-cyan)]/20 bg-[var(--cosmic-deep)]/80 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)]"
          aria-label="Go to homepage"
        >
          <h1
            className={`text-xl font-bold text-[var(--cosmic-foreground)] ${
              reducedMotion ? "" : "transition-colors"
            }`}
            style={{
              color:
                theme === "dark"
                  ? "var(--cosmic-foreground)"
                  : "var(--cosmic-gold)",
            }}
          >
            Cosmic
            <span className="text-[var(--cosmic-gold)]">Shelf</span>
          </h1>
        </Link>

        <nav
          className="hidden min-w-0 items-center gap-6 md:flex"
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[var(--cosmic-foreground)] transition-colors hover:text-[var(--cosmic-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)]"
              aria-label={`Navigate to ${item.label}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            id="three-dot-menu"
            onClick={handleThreeDotMenuClick}
            className="hidden items-center justify-center rounded-md p-2 text-[var(--cosmic-foreground)] transition-colors hover:bg-[var(--cosmic-cyan)]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)] md:flex"
            aria-haspopup="dialog"
            aria-label="Open navigation menu"
          >
            <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center justify-center rounded-md p-2 text-[var(--cosmic-foreground)] transition-colors hover:bg-[var(--cosmic-cyan)]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)]"
            aria-label={
              theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {!systemReducedMotion && (
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="hidden items-center justify-center gap-2 rounded-md p-2 text-sm text-[var(--cosmic-foreground)] transition-colors hover:bg-[var(--cosmic-cyan)]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)] sm:flex"
              aria-label={
                reducedMotion
                  ? "Resume animations"
                  : "Reduce animations"
              }
              aria-pressed={reducedMotion}
            >
              {reducedMotion ? (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden lg:inline">Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden lg:inline">
                    Reduce Motion
                  </span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            id="menu-toggle"
            onClick={handleMobileMenuClick}
            className="flex items-center justify-center rounded-md p-2 text-[var(--cosmic-foreground)] transition-colors hover:bg-[var(--cosmic-cyan)]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)] md:hidden"
            aria-label="Open sidebar"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default TopBar