"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { books } from "@/data/books"
import { Heart } from "lucide-react"

export default function WishlistPage() {
  useEffect(() => {
    // Initialize wishlist from localStorage
    const stored = localStorage.getItem("cosmic-wishlist")
    if (stored) {
      // Wishlist is already set up
    }
  }, [])

  const [items, setItems] = useState<any[]>([])
  const [wishlistLoaded, setWishlistLoaded] = useState(false)

  useEffect(() => {
    try {
      const stored =
        window.localStorage.getItem("cosmic-shelf-wishlist") ??
        window.localStorage.getItem("cosmic-wishlist")

      const parsed = stored ? JSON.parse(stored) : []
      setItems(Array.isArray(parsed) ? parsed : [])
    } catch {
      setItems([])
    } finally {
      setWishlistLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!wishlistLoaded) return

    window.localStorage.setItem(
      "cosmic-shelf-wishlist",
      JSON.stringify(items),
    )
  }, [items, wishlistLoaded])

  useEffect(() => {
    localStorage.setItem("cosmic-wishlist", JSON.stringify(items))
  }, [items])

  const addToWishlist = (bookId: string) => {
    setItems((prev) => {
      if (prev.some((item) => item.bookId === bookId)) return prev
      return [...prev, { bookId }]
    })
  }

  const removeFromWishlist = (bookId: string) => {
    setItems((prev) => prev.filter((item) => item.bookId !== bookId))
  }

  const formatPrice = (price: string) => {
    const num = parseInt(price)
    return `₹${num.toLocaleString()}`
  }

  const wishlistItems = items.map((item) => {
    const book = books.find((b) => b.id === item.bookId)
    return book ? { ...item, ...book } : null
  }).filter(Boolean)

  return (
    <section className="py-16 lg:py-24" aria-labelledby="wishlist-page">
      <div className="max-w-7xl mx-auto">

        <h2 id="wishlist-page" className="text-3xl font-bold text-[var(--cosmic-foreground)] mb-8">
          Wishlist
        </h2>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[var(--cosmic-muted)] text-lg">
              Your wishlist is empty. <Link href="/shop" className="text-[var(--cosmic-gold)] hover:text-[var(--cosmic-gold)] transition-colors">Start adding books</Link> to your wishlist.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {wishlistItems.map((item, index) => {
              if (!item) return null

              return (
                <div
                  key={index}
                  className="round-xl p-6 bg-[var(--cosmic-deep)] border border-[var(--cosmic-cyan)]/10"
                >
                  <div className="flex items-start gap-4">
                    {/* Book cover */}
                    <div className="flex-shrink-0 aspect-square w-24 rounded-xl bg-[var(--cosmic-indigo)]/20">
                      <img
                        src={`/assets/covers/${item.slug}.svg`}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Book details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-medium text-[var(--cosmic-foreground)]">{item.title}</h3>
                      <p className="text-sm text-[var(--cosmic-muted)]">
                        by {item.author}
                      </p>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="ml-4 flex-shrink-0 py-2 rounded-md bg-[var(--cosmic-red)]/10 text-[var(--cosmic-red)] hover:bg-[var(--cosmic-red)]/20 transition-colors text-sm"
                      aria-label="Remove from wishlist"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Add books section */}
        <div className="mt-8">
          <h3 className="text-sm font-medium text-[var(--cosmic-muted)] mb-4">
            Add books to wishlist
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {books.slice(0, 10).map((book) => (
              <button
                key={book.id}
                className="group round-xl p-3 bg-[var(--cosmic-deep)] border border-[var(--cosmic-cyan)]/10 hover:border-[var(--cosmic-gold)]/30 transition-colors cursor-pointer"
                onClick={() => addToWishlist(book.id)}
              >
                <img
                  src={`/assets/covers/${book.slug}.svg`}
                  alt={book.title}
                  className="w-full h-16 object-cover mb-2"
                />
                <span className="text-xs text-[var(--cosmic-muted)]">
                  {book.title.substring(0, 12)}{book.title.length > 12 ? "..." : ""}
                </span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
