"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { books, type Book } from "@/data/books"
import { Heart } from "lucide-react"

// Cart item type
type CartItem = {
  bookId: string
  quantity: number
}

// Initialize cart from localStorage or empty cart
const useCart = () => {
  const [items, setItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem("cosmic-cart")
    return stored ? JSON.parse(stored) : []
  })

  useEffect(() => {
    localStorage.setItem("cosmic-cart", JSON.stringify(items))
  }, [items])

  const addItem = (bookId: string) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.bookId === bookId)
      if (existing) {
        return prev.map((item) =>
          item.bookId === bookId ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { bookId, quantity: 1 }]
    })
  }

  const removeItem = (bookId: string) => {
    setItems((prev) => prev.filter((item) => item.bookId !== bookId))
  }

  const moveToWishlist = (bookId: string) => {
    setItems((prev) => prev.filter((item) => item.bookId !== bookId))
  }

  const updateQuantity = (bookId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(bookId)
    } else {
      setItems((prev) =>
        prev.map((item) =>
          item.bookId === bookId ? { ...item, quantity } : item
        )
      )
    }
  }

  const subtotal = useCallback(() => {
    return items.reduce(
      (total, item) => {
        const book = books.find((b) => b.id === item.bookId)
        return total + (book ? parseInt(book.price) * item.quantity : 0)
      },
      0
    )
  }, [items])

  const wishlistCount = useCallback(() => {
    // Count items that were moved to wishlist from localStorage
    const storedWishlist = localStorage.getItem("cosmic-wishlist")
    return storedWishlist ? JSON.parse(storedWishlist).length : 0
  }, [])

  return {
    items,
    setItems,
    addItem,
    removeItem,
    moveToWishlist,
    updateQuantity,
    subtotal,
    wishlistCount,
  }
}

// Coupon schema
const couponSchema = z.object({
  code: z.string().min(3).max(20),
})

type CouponValues = z.infer<typeof couponSchema>

export default function CartPage() {
  const { items, addItem, removeItem, moveToWishlist, updateQuantity, subtotal } = useCart()
  const router = useRouter()
  const [coupon, setCoupon] = useState<CouponValues | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  // Format price
  const formatPrice = (price: string) => {
    const num = parseInt(price)
    return `₹${num.toLocaleString()}`
  }

  // Calculate totals
  const deliveryFee = 50 // Fixed delivery fee
  const total = subtotal() + deliveryFee

  // Handle coupon application
  const handleApplyCoupon = (code: string) => {
    // Demo coupons
    const demoCoupons = ["COSMIC10", "WELCOME15", "SPACE10"]
    if (demoCoupons.includes(code)) {
      setCoupon({ code })
      setError(null)
    } else {
      setError("Invalid demo coupon code")
      setTimeout(() => setError(null), 2000)
    }
  }

  // Handle form submission
  const onSubmit = async (data: {
    name: string
    email: string
    phone?: string
    address: string
    deliveryMethod: string
    paymentOption: string
  }) => {
    setLoading(true)
    // Simulate checkout
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setLoading(false)
    router.push("/checkout/success")
  }

  return (
    <section className="py-16 lg:py-24" aria-labelledby="cart-page">
      <div className="max-w-7xl mx-auto">

        <h2 id="cart-page" className="text-3xl font-bold text-[var(--cosmic-foreground)] mb-8">
          Cart
        </h2>

        {/* Cart items */}
        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[var(--cosmic-muted)] text-lg">
              Your cart is empty. <Link href="/shop" className="text-[var(--cosmic-gold)] hover:text-[var(--cosmic-gold)] transition-colors">Start shopping</Link>.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {items.map((item, index) => {
              const book = books.find((b) => b.id === item.bookId)
              if (!book) return null

              return (
                <div
                  key={index}
                  className="round-xl p-6 bg-[var(--cosmic-deep)] border border-[var(--cosmic-cyan)]/10"
                >
                  <div className="flex items-start gap-4">
                    {/* Book cover */}
                    <div className="flex-shrink-0 aspect-square w-24 rounded-xl bg-[var(--cosmic-indigo)]/20">
                      <img
                        src={`/assets/covers/${book.slug}.svg`}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Book details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-medium text-[var(--cosmic-foreground)]">{book.title}</h3>
                      <p className="text-sm text-[var(--cosmic-muted)]">
                        by {book.author}
                      </p>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-3 w-48">
                      <button
                        onClick={() => updateQuantity(item.bookId, item.quantity - 1)}
                        className="flex-1 py-2 rounded-md bg-[var(--cosmic-indigo)]/20 text-[var(--cosmic-foreground)] hover:bg-[var(--cosmic-cyan)]/30 transition-colors text-sm"
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="flex-1 text-center{min-w-[3rem]} text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.bookId, item.quantity + 1)}
                        className="flex-1 py-2 rounded-md bg-[var(--cosmic-indigo)]/20 text-[var(--cosmic-foreground)] hover:bg-[var(--cosmic-cyan)]/30 transition-colors text-sm"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={() => removeItem(item.bookId)}
                      className="ml-4 flex-shrink-0 py-2 rounded-md bg-[var(--cosmic-red)]/10 text-[var(--cosmic-red)] hover:bg-[var(--cosmic-red)]/20 transition-colors text-sm"
                      aria-label="Remove item"
                    >
                      Remove
                    </button>
                  </div>

                  {/* Move to wishlist */}
                  <button
                    onClick={() => moveToWishlist(item.bookId)}
                    className="mt-3 py-2 rounded-md bg-[var(--cosmic-gold)]/10 text-[var(--cosmic-gold)] hover:bg-[var(--cosmic-amber)]/20 transition-colors text-sm"
                    aria-label="Move to wishlist"
                  >
                    <Heart className="w-3 h-3 inline mr-1" /> Move to Wishlist
                  </button>
                </div>
              )
            })}
          </div>
        )}

        {/* Cart summary */}
        <div className="mt-8 rounded-xl bg-[var(--cosmic-deep)]/20 p-8 border border-[var(--cosmic-cyan)]/20">
          <div className="grid grid-cols-2 gap-6">
            {/* Subtotal */}
            <div>
              <h3 className="text-sm font-medium text-[var(--cosmic-muted)] mb-3">Subtotal</h3>
              <p className="text-2xl font-medium text-[var(--cosmic-gold)]">
                {formatPrice(subtotal().toString())
              }
              </p>
            </div>

            {/* Delivery */}
            <div>
              <h3 className="text-sm font-medium text-[var(--cosmic-muted)] mb-3">Delivery</h3>
              <p className="text-sm text-[var(--cosmic-muted)]">
                Estimated delivery by — Tomorrow, Dec 10
              </p>
            </div>

            {/* Coupon */}
            <div>
              <h3 className="text-sm font-medium text-[var(--cosmic-muted)] mb-3">Coupon</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  const formData = new FormData(e.target as HTMLFormElement)
                  const code = formData.get("code") as string
                  handleApplyCoupon(code)
                }}
              >
                <input
                  type="text"
                  name="code"
                  placeholder="Demo coupon code"
                  value={coupon?.code ?? ""}
                  onChange={(e) => {
                    const code = e.target.value
                    if (code) {
                      handleApplyCoupon(code)
                    } else {
                      setCoupon(null)
                      setError(null)
                    }
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--cosmic-indigo)]/20 border border-[var(--cosmic-cyan)]/30 focus:border-[var(--cosmic-gold)] focus:outline-none transition-colors"
                />
                {error && (
                  <p className="text-xs text-[var(--cosmic-red)] mt-2">{error}</p>
                )}
                <button
                  type="submit"
                  className="mt-3 w-full py-3 rounded-md bg-[var(--cosmic-gold)] text-[var(--cosmic-deep)] font-medium hover:bg-[var(--cosmic-amber)] transition-colars mt-2"
                >
                  Apply
                </button>
              </form>
            </div>

            {/* Total */}
            <div className="pt-4 border-t border-[var(--cosmic-cyan)]/10">
              <h3 className="text-sm font-medium text-[var(--cosmic-muted)] mb-3">Total</h3>
              <p className="text-3xl font-bold text-[var(--cosmic-gold)]">
                {formatPrice(total.toString())
              }
              </p>
            </div>
          </div>

          {/* Checkout button */}
          <button
            onClick={() => router.push("/checkout")}
            className="w-full py-4 rounded-md bg-[var(--cosmic-gold)] text-[var(--cosmic-deep)] font-medium hover:bg-[var(--cosmic-amber)] transition-colars mt-4"
          >
            Proceed to Checkout
          </button>
        </div>

        {/* Empty state / Continue shopping */}
        <div className="mt-8 text-center">
          <p className="text-[var(--cosmic-muted)]">
            <Link href="/shop" className="text-[var(--cosmic-gold)] hover:text-[var(--cosmic-gold)] transition-colors">
              Continue Shopping
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}