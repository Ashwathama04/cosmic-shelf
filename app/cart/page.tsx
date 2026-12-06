"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import {
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
} from "lucide-react"

import { books } from "@/data/books"

type StoredCartItem = {
  id?: string
  bookId?: string
  slug?: string
  title?: string
  author?: string
  price?: string | number
  cover?: string
  format?: string
  quantity?: number
}

type CartItem = {
  id: string
  slug: string
  title: string
  author: string
  price: number
  cover: string
  format: string
  quantity: number
}

type WishlistItem = {
  id: string
  slug: string
  title: string
  author: string
  price: number
  cover: string
}

const CART_STORAGE_KEYS = ["cosmic-shelf-cart", "cosmic-cart"]
const WISHLIST_STORAGE_KEYS = ["cosmic-shelf-wishlist", "cosmic-wishlist"]

const DEMO_COUPONS: Record<string, number> = {
  COSMIC10: 10,
  WELCOME15: 15,
  SPACE10: 10,
}

function parsePrice(price: string | number | undefined): number {
  if (typeof price === "number") {
    return price
  }

  if (!price) {
    return 0
  }

  const numericPrice = Number.parseFloat(
    String(price).replace(/[₹,\s]/g, ""),
  )

  return Number.isNaN(numericPrice) ? 0 : numericPrice
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price)
}

function getBookCover(book: (typeof books)[number]) {
  if (
    "cover" in book &&
    typeof book.cover === "string" &&
    book.cover.trim()
  ) {
    return book.cover
  }

  return `/assets/covers/${book.slug}.svg`
}

function readStoredCart(): StoredCartItem[] {
  if (typeof window === "undefined") {
    return []
  }

  try {
    const storedCart =
      window.localStorage.getItem(CART_STORAGE_KEYS[0]) ??
      window.localStorage.getItem(CART_STORAGE_KEYS[1])

    if (!storedCart) {
      return []
    }

    const parsedCart: unknown = JSON.parse(storedCart)

    return Array.isArray(parsedCart)
      ? (parsedCart as StoredCartItem[])
      : []
  } catch {
    return []
  }
}

function normaliseCartItem(item: StoredCartItem): CartItem | null {
  const itemId = String(item.id ?? item.bookId ?? "")
  const itemSlug = item.slug ?? ""

  const matchingBook = books.find(
    (book) =>
      String(book.id) === itemId ||
      (itemSlug && book.slug === itemSlug),
  )

  if (!matchingBook && !item.title) {
    return null
  }

  const quantity = Math.max(1, Number(item.quantity) || 1)

  if (matchingBook) {
    return {
      id: String(matchingBook.id),
      slug: matchingBook.slug,
      title: matchingBook.title,
      author: matchingBook.author,
      price: parsePrice(item.price ?? matchingBook.price),
      cover: item.cover || getBookCover(matchingBook),
      format: item.format || String(matchingBook.format || "paperback"),
      quantity,
    }
  }

  return {
    id: itemId || itemSlug || crypto.randomUUID(),
    slug: itemSlug,
    title: item.title ?? "Book",
    author: item.author ?? "Unknown author",
    price: parsePrice(item.price),
    cover: item.cover ?? "",
    format: item.format ?? "paperback",
    quantity,
  }
}

function saveCart(items: CartItem[]) {
  window.localStorage.setItem(
    CART_STORAGE_KEYS[0],
    JSON.stringify(items),
  )

  window.localStorage.removeItem(CART_STORAGE_KEYS[1])
}

function readWishlist(): WishlistItem[] {
  if (typeof window === "undefined") {
    return []
  }

  try {
    const storedWishlist =
      window.localStorage.getItem(WISHLIST_STORAGE_KEYS[0]) ??
      window.localStorage.getItem(WISHLIST_STORAGE_KEYS[1])

    if (!storedWishlist) {
      return []
    }

    const parsedWishlist: unknown = JSON.parse(storedWishlist)

    return Array.isArray(parsedWishlist)
      ? (parsedWishlist as WishlistItem[])
      : []
  } catch {
    return []
  }
}

function saveWishlist(items: WishlistItem[]) {
  window.localStorage.setItem(
    WISHLIST_STORAGE_KEYS[0],
    JSON.stringify(items),
  )

  window.localStorage.removeItem(WISHLIST_STORAGE_KEYS[1])
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([])
  const [cartLoaded, setCartLoaded] = useState(false)
  const [couponInput, setCouponInput] = useState("")
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string
    discountPercent: number
  } | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const storedItems = readStoredCart()
      .map(normaliseCartItem)
      .filter((item): item is CartItem => item !== null)

    setItems(storedItems)
    setCartLoaded(true)
  }, [])

  useEffect(() => {
    if (!cartLoaded) {
      return
    }

    saveCart(items)
  }, [items, cartLoaded])

  const subtotal = useMemo(() => {
    return items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    )
  }, [items])

  const discount = useMemo(() => {
    if (!appliedCoupon) {
      return 0
    }

    return Math.round(
      subtotal * (appliedCoupon.discountPercent / 100),
    )
  }, [appliedCoupon, subtotal])

  const deliveryFee = items.length > 0 ? 50 : 0
  const total = Math.max(0, subtotal - discount + deliveryFee)

  function updateQuantity(id: string, format: string, quantity: number) {
    setItems((currentItems) => {
      if (quantity <= 0) {
        return currentItems.filter(
          (item) => !(item.id === id && item.format === format),
        )
      }

      return currentItems.map((item) =>
        item.id === id && item.format === format
          ? {
              ...item,
              quantity,
            }
          : item,
      )
    })
  }

  function removeItem(id: string, format: string) {
    setItems((currentItems) =>
      currentItems.filter(
        (item) => !(item.id === id && item.format === format),
      ),
    )
  }

  function moveToWishlist(item: CartItem) {
    const currentWishlist = readWishlist()
    const alreadyInWishlist = currentWishlist.some(
      (wishlistItem) => wishlistItem.id === item.id,
    )

    if (!alreadyInWishlist) {
      saveWishlist([
        ...currentWishlist,
        {
          id: item.id,
          slug: item.slug,
          title: item.title,
          author: item.author,
          price: item.price,
          cover: item.cover,
        },
      ])
    }

    removeItem(item.id, item.format)
  }

  function handleApplyCoupon() {
    const code = couponInput.trim().toUpperCase()

    if (!code) {
      setAppliedCoupon(null)
      setError(null)
      return
    }

    const discountPercent = DEMO_COUPONS[code]

    if (!discountPercent) {
      setAppliedCoupon(null)
      setError("Invalid demo coupon code. Try COSMIC10, WELCOME15 or SPACE10.")
      return
    }

    setAppliedCoupon({
      code,
      discountPercent,
    })
    setCouponInput(code)
    setError(null)
  }

  function clearCart() {
    setItems([])
    setAppliedCoupon(null)
    setCouponInput("")
    setError(null)
  }

  if (!cartLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050510] px-4 text-slate-100">
        <p className="text-slate-400">Loading cart…</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#050510] px-4 py-16 text-slate-100 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Book Universe
          </p>

          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            Cart
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400">
            Review your selected books before proceeding to demo checkout.
          </p>
        </header>

        {items.length === 0 ? (
          <section className="flex min-h-96 flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-300/20 bg-slate-950/40 px-6 text-center">
            <ShoppingBag className="mb-5 h-14 w-14 text-slate-600" />

            <h2 className="text-2xl font-bold text-white">
              Your cart is empty
            </h2>

            <p className="mt-3 max-w-md text-slate-400">
              Start exploring the shop and add books, novels or astrology
              titles to your cart.
            </p>

            <Link
              href="/shop"
              className="mt-7 rounded-xl bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
            >
              Start Shopping
            </Link>
          </section>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
            <section
              className="space-y-5"
              aria-label="Cart items"
            >
              {items.map((item) => (
                <article
                  key={`${item.id}-${item.format}`}
                  className="rounded-2xl border border-cyan-300/10 bg-slate-950/65 p-5 sm:p-6"
                >
                  <div className="grid gap-5 sm:grid-cols-[96px_minmax(0,1fr)]">
                    <Link
                      href={item.slug ? `/shop/${item.slug}` : "/shop"}
                      className="block overflow-hidden rounded-xl bg-indigo-950/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                    >
                      {item.cover ? (
                        <img
                          src={item.cover}
                          alt={`Cover of ${item.title}`}
                          className="h-32 w-full object-cover sm:h-32"
                        />
                      ) : (
                        <div className="flex h-32 items-center justify-center text-xs text-slate-500">
                          Book
                        </div>
                      )}
                    </Link>

                    <div className="min-w-0">
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="min-w-0">
                          <Link
                            href={item.slug ? `/shop/${item.slug}` : "/shop"}
                            className="text-lg font-semibold text-white transition hover:text-amber-300"
                          >
                            {item.title}
                          </Link>

                          <p className="mt-1 text-sm text-slate-400">
                            by {item.author}
                          </p>

                          <p className="mt-2 text-xs capitalize text-slate-500">
                            Format: {item.format}
                          </p>

                          <p className="mt-3 text-xl font-bold text-amber-300">
                            {formatPrice(item.price)}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          <div className="inline-flex overflow-hidden rounded-xl border border-cyan-300/20 bg-indigo-950/20">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  item.format,
                                  item.quantity - 1,
                                )
                              }
                              className="flex h-10 w-10 items-center justify-center text-slate-200 transition hover:bg-cyan-300/10"
                              aria-label={`Decrease quantity for ${item.title}`}
                            >
                              <Minus className="h-4 w-4" />
                            </button>

                            <output className="flex min-w-12 items-center justify-center px-2 text-sm font-semibold text-white">
                              {item.quantity}
                            </output>

                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  item.format,
                                  item.quantity + 1,
                                )
                              }
                              className="flex h-10 w-10 items-center justify-center text-slate-200 transition hover:bg-cyan-300/10"
                              aria-label={`Increase quantity for ${item.title}`}
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => moveToWishlist(item)}
                            className="inline-flex h-10 items-center gap-2 rounded-xl border border-rose-300/20 px-3 text-sm font-medium text-rose-200 transition hover:bg-rose-300/10"
                          >
                            <Heart className="h-4 w-4" />
                            Wishlist
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              removeItem(item.id, item.format)
                            }
                            className="inline-flex h-10 items-center gap-2 rounded-xl border border-red-300/20 px-3 text-sm font-medium text-red-300 transition hover:bg-red-300/10"
                          >
                            <Trash2 className="h-4 w-4" />
                            Remove
                          </button>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <p className="text-sm text-slate-400">
                          Item total:{" "}
                          <span className="font-semibold text-white">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            <aside className="lg:sticky lg:top-6 lg:self-start">
              <section className="rounded-2xl border border-cyan-300/15 bg-slate-950/80 p-5 sm:p-6">
                <h2 className="text-xl font-bold text-white">
                  Order Summary
                </h2>

                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Subtotal</dt>
                    <dd className="font-medium text-white">
                      {formatPrice(subtotal)}
                    </dd>
                  </div>

                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Delivery</dt>
                    <dd className="font-medium text-white">
                      {formatPrice(deliveryFee)}
                    </dd>
                  </div>

                  {appliedCoupon && (
                    <div className="flex justify-between gap-4 text-emerald-300">
                      <dt>
                        Coupon {appliedCoupon.code} (
                        {appliedCoupon.discountPercent}%)
                      </dt>
                      <dd>-{formatPrice(discount)}</dd>
                    </div>
                  )}

                  <div className="flex justify-between gap-4 border-t border-white/10 pt-4">
                    <dt className="text-base font-semibold text-white">
                      Total
                    </dt>
                    <dd className="text-2xl font-bold text-amber-300">
                      {formatPrice(total)}
                    </dd>
                  </div>
                </dl>

                <form
                  className="mt-6"
                  onSubmit={(event) => {
                    event.preventDefault()
                    handleApplyCoupon()
                  }}
                >
                  <label
                    htmlFor="coupon-code"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Demo coupon code
                  </label>

                  <input
                    id="coupon-code"
                    type="text"
                    name="code"
                    placeholder="COSMIC10"
                    value={couponInput}
                    onChange={(event) => {
                      setCouponInput(event.target.value.toUpperCase())
                      setError(null)
                    }}
                    className="w-full rounded-xl border border-cyan-300/20 bg-indigo-950/25 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/10"
                  />

                  <p className="mt-2 text-xs text-slate-500">
                    Try: COSMIC10, WELCOME15 or SPACE10
                  </p>

                  {error && (
                    <p
                      className="mt-2 text-sm text-red-400"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-4 w-full rounded-xl border border-amber-300/30 px-5 py-3 font-semibold text-amber-300 transition hover:bg-amber-300/10"
                  >
                    Apply Coupon
                  </button>
                </form>

                <Link
                  href="/checkout"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Proceed to Checkout
                </Link>

                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-3 w-full rounded-xl border border-red-300/20 px-5 py-3 font-semibold text-red-300 transition hover:bg-red-300/10"
                >
                  Clear Cart
                </button>

                <Link
                  href="/shop"
                  className="mt-3 block w-full rounded-xl border border-cyan-300/20 px-5 py-3 text-center font-semibold text-cyan-200 transition hover:bg-cyan-300/10"
                >
                  Continue Shopping
                </Link>
              </section>

              <p className="mt-4 rounded-xl border border-amber-300/20 bg-amber-300/5 p-4 text-xs leading-5 text-amber-100">
                This is a demo cart. Connect real inventory, tax,
                shipping and payment systems before launch.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}