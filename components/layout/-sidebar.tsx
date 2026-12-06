"use client"

import {
  BookOpen,
  BriefcaseBusiness,
  CircleUserRound,
  Gamepad2,
  Heart,
  Home,
  Menu,
  MessageCircle,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Sun,
  X,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
} from "react"

type NavItem = {
  label: string
  href: string
  icon: LucideIcon
  external?: boolean
}

const navItems: NavItem[] = [
  {
    label: "Home",
    href: "/",
    icon: Home,
  },
  {
    label: "Book Shop",
    href: "/shop",
    icon: BookOpen,
  },
  {
    label: "Categories",
    href: "/categories",
    icon: Sparkles,
  },
  {
    label: "Portfolio",
    href: "/portfolio",
    icon: BriefcaseBusiness,
  },
  {
    label: "Admin Games",
    href: "/games",
    icon: Gamepad2,
  },
  {
    label: "Software Development",
    href: "/software-development",
    icon: ShoppingBag,
  },
  {
    label: "Create Account",
    href: "/account/register",
    icon: CircleUserRound,
  },
  {
    label: "Wishlist",
    href: "/wishlist",
    icon: Heart,
  },
  {
    label: "Cart",
    href: "/cart",
    icon: ShoppingCart,
  },
  {
    label: "Contact",
    href: "/contact",
    icon: MessageCircle,
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const sidebarId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerButtonRef = useRef<HTMLButtonElement>(null)

  const [open, setOpen] = useState(false)

  function closeSidebar() {
    setOpen(false)
  }

  function toggleSidebar() {
    setOpen((currentState) => !currentState)
  }

  function handleOverlayClick(
    event: MouseEvent<HTMLButtonElement>,
  ) {
    event.preventDefault()
    closeSidebar()
  }

  useEffect(() => {
    if (!open) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeSidebar()
        triggerButtonRef.current?.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 0)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    closeSidebar()
  }, [pathname])

  return (
    <>
      {/* Fixed menu trigger */}
      <button
        ref={triggerButtonRef}
        type="button"
        onClick={toggleSidebar}
        className="fixed right-4 top-4 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-[var(--cosmic-cyan)]/25 bg-[var(--cosmic-deep)]/90 text-[var(--cosmic-foreground)] shadow-lg backdrop-blur-md transition-colors hover:border-[var(--cosmic-gold)]/50 hover:text-[var(--cosmic-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)] sm:right-6 sm:top-6"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls={sidebarId}
      >
        {open ? (
          <X className="h-6 w-6" aria-hidden="true" />
        ) : (
          <Menu className="h-6 w-6" aria-hidden="true" />
        )}
      </button>

      {/* Background overlay */}
      <button
        type="button"
        onClick={handleOverlayClick}
        className={`fixed inset-0 z-40 bg-black/65 backdrop-blur-sm transition-opacity duration-300 ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-label="Close navigation menu"
        tabIndex={open ? 0 : -1}
      />

      {/* Sidebar panel */}
      <aside
        id={sidebarId}
        className={`fixed bottom-0 right-0 top-0 z-50 flex h-dvh w-[min(88vw,320px)] flex-col border-l border-[var(--cosmic-cyan)]/20 bg-[var(--cosmic-deep)] shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Main navigation"
        aria-hidden={!open}
      >
        <header className="flex items-center gap-3 border-b border-[var(--cosmic-cyan)]/15 px-6 py-5 pr-20">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--cosmic-gold)]/10">
            <Sun
              className="h-6 w-6 text-[var(--cosmic-gold)]"
              aria-hidden="true"
            />
          </span>

          <div className="min-w-0">
            <p className="truncate text-lg font-bold text-[var(--cosmic-foreground)]">
              Cosmic Shelf
            </p>

            <p className="truncate text-xs text-[var(--cosmic-muted)]">
              Stories, stars, software and worlds
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeSidebar}
            className="sr-only"
            aria-label="Close sidebar"
            tabIndex={open ? 0 : -1}
          >
            Close navigation menu
          </button>
        </header>

        <nav
          className="flex-1 overflow-y-auto px-4 py-5"
          aria-label="Cosmic Shelf pages"
        >
          <ul className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon

              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`)

              return (
                <li key={item.href}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeSidebar}
                      className={getNavigationClass(isActive)}
                      tabIndex={open ? 0 : -1}
                    >
                      <Icon
                        className="h-5 w-5 shrink-0"
                        aria-hidden="true"
                      />

                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={closeSidebar}
                      className={getNavigationClass(isActive)}
                      aria-current={isActive ? "page" : undefined}
                      tabIndex={open ? 0 : -1}
                    >
                      <Icon
                        className="h-5 w-5 shrink-0"
                        aria-hidden="true"
                      />

                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <footer className="border-t border-[var(--cosmic-cyan)]/15 p-4">
          <Link
            href="/account"
            onClick={closeSidebar}
            className="flex items-center gap-3 rounded-xl border border-[var(--cosmic-cyan)]/15 bg-[var(--cosmic-indigo)]/15 px-4 py-3 text-sm font-medium text-[var(--cosmic-foreground)] transition-colors hover:border-[var(--cosmic-gold)]/40 hover:bg-[var(--cosmic-gold)]/10"
            tabIndex={open ? 0 : -1}
          >
            <CircleUserRound
              className="h-5 w-5 text-[var(--cosmic-gold)]"
              aria-hidden="true"
            />

            <span>Account &amp; Profile</span>
          </Link>

          <button
            type="button"
            onClick={() => {
              closeSidebar()
              triggerButtonRef.current?.focus()
            }}
            className="mt-3 w-full rounded-xl px-4 py-3 text-left text-sm text-[var(--cosmic-muted)] transition-colors hover:bg-white/5 hover:text-[var(--cosmic-foreground)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)]"
            tabIndex={open ? 0 : -1}
          >
            Close menu
          </button>
        </footer>
      </aside>
    </>
  )
}

function getNavigationClass(isActive: boolean) {
  return `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)] ${
    isActive
      ? "bg-[var(--cosmic-gold)]/15 text-[var(--cosmic-gold)]"
      : "text-[var(--cosmic-foreground)] hover:bg-[var(--cosmic-cyan)]/10 hover:text-[var(--cosmic-cyan)]"
  }`
}

export default Sidebar