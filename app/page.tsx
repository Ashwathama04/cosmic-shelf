"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Heart, ShoppingCart, Trash2 } from "lucide-react"

import { books } from "@/data/books"

type StoredWishlistItem = {
  id?: string
  bookId?: string
  slug?: string
  title?: string
  author?: string
  price?: string | number
  cover?: string
}

type WishlistItem = {
  id: string
  slug: string
  title: string
  author: string
  price: number
  cover: string
}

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
  bookId: string
  slug: string
  title: string
  author: string
  price: number
  cover: string
  format: string
  quantity: number
}

const PRIMARY_WISHLIST_KEY = "cosmic-shelf-wishlist"
const LEGACY_WISHLIST_KEY = "cosmic-wishlist"

const PRIMARY_CART_KEY = "cosmic-shelf-cart"
const LEGACY_CART_KEY = "cosmic-cart"

function parsePrice(price: string | number | undefined): number {
  if (typeof price === "number") {
    return Number.isFinite(price) ? price : 0
  }

  if (!price) {
    return 0
  }

  const parsedPrice = Number.parseFloat(
    String(price).replace(/[₹,\s]/g, ""),
  )

  return Number.isNaN(parsedPrice) ? 0 : parsedPrice
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price)
}

function getBookCover(book: (typeof books)[number]): string {
  if (
    "cover" in book &&
    typeof book.cover === "string" &&
    book.cover.trim()
  ) {
    return book.cover
  }

  return `/assets/covers/${book.slug}.svg`
}

function isLocalStorageAvailable(): boolean {
  if (typeof window === "undefined") {
    return false
  }

  try {
    const storage = window.localStorage
    const testKey = "__cosmic_shelf_storage_test__"

    storage.setItem(testKey, "1")
    storage.removeItem(testKey)

    return true
  } catch {
    return false
  }
}

function readStorageArray<T>(
  primaryKey: string,
  legacyKey?: string,
): T[] {
  if (!isLocalStorageAvailable()) {
    return []
  }

  try {
    const storedValue =
      window.localStorage.getItem(primaryKey) ??
      (legacyKey
        ? window.localStorage.getItem(legacyKey)
        : null)

    if (!storedValue) {
      return []
    }

    const parsedValue: unknown = JSON.parse(storedValue)

    return Array.isArray(parsedValue)
      ? (parsedValue as T[])
      : []
  } catch {
    return []
  }
}

function writeStorageArray<T>(
  primaryKey: string,
  items: T[],
  legacyKey?: string,
) {
  if (!isLocalStorageAvailable()) {
    return
  }

  try {
    window.localStorage.setItem(
      primaryKey,
      JSON.stringify(items),
    )

    if (legacyKey) {
      window.localStorage.removeItem(legacyKey)
    }
  } catch {
    // Storage may be blocked by the browser.
  }
}

function normaliseWishlistItem(
  item: StoredWishlistItem,
): WishlistItem | null {
  const itemId = String(item.id ?? item.bookId ?? "")
  const itemSlug = item.slug ?? ""

  const matchingBook = books.find(
    (book) =>
      String(book.id) === itemId ||
      (itemSlug.length > 0 && book.slug === itemSlug),
  )

  if (matchingBook) {
    return {
      id: String(matchingBook.id),
      slug: matchingBook.slug,
      title: matchingBook.title,
      author: matchingBook.author,
      price: parsePrice(item.price ?? matchingBook.price),
      cover: item.cover || getBookCover(matchingBook),
    }
  }

  if (!item.title || (!itemId && !itemSlug)) {
    return null
  }

  return {
    id: itemId || itemSlug,
    slug: itemSlug,
    title: item.title,
    author: item.author ?? "Unknown author",
    price: parsePrice(item.price),
    cover: item.cover ?? "",
  }
}

function normaliseCartItem(
  item: StoredCartItem,
): CartItem | null {
  const itemId = String(item.id ?? item.bookId ?? "")
  const itemSlug = item.slug ?? ""

  if (!itemId && !itemSlug) {
    return null
  }

  const matchingBook = books.find(
    (book) =>
      String(book.id) === itemId ||
      (itemSlug.length > 0 && book.slug === itemSlug),
  )

  if (matchingBook) {
    return {
      id: String(matchingBook.id),
      bookId: String(matchingBook.id),
      slug: matchingBook.slug,
      title: matchingBook.title,
      author: matchingBook.author,
      price: parsePrice(item.price ?? matchingBook.price),
      cover: item.cover || getBookCover(matchingBook),
      format: item.format ?? "paperback",
      quantity: Math.max(1, Number(item.quantity) || 1),
    }
  }

  if (!item.title) {
    return null
  }

  return {
    id: itemId || itemSlug,
    bookId: itemId || itemSlug,
    slug: itemSlug,
    title: item.title,
    author: item.author ?? "Unknown author",
    price: parsePrice(item.price),
    cover: item.cover ?? "",
    format: item.format ?? "paperback",
    quantity: Math.max(1, Number(item.quantity) || 1),
  }
}

function readWishlist(): WishlistItem[] {
  return readStorageArray<StoredWishlistItem>(
    PRIMARY_WISHLIST_KEY,
    LEGACY_WISHLIST_KEY,
  )
    .map(normaliseWishlistItem)
    .filter(
      (item): item is WishlistItem => item !== null,
    )
}

function saveWishlist(items: WishlistItem[]) {
  writeStorageArray(
    PRIMARY_WISHLIST_KEY,
    items,
    LEGACY_WISHLIST_KEY,
  )
}

function readCart(): CartItem[] {
  return readStorageArray<StoredCartItem>(
    PRIMARY_CART_KEY,
    LEGACY_CART_KEY,
  )
    .map(normaliseCartItem)
    .filter((item): item is CartItem => item !== null)
}

function saveCart(items: CartItem[]) {
  writeStorageArray(
    PRIMARY_CART_KEY,
    items,
    LEGACY_CART_KEY,
  )
}

export default function WishlistPage() {
  /*
   * Important:
   * localStorage yahan useState initializer mein read nahi ho raha.
   * Initial state server aur browser dono mein empty rahega.
   */
  const [items, setItems] = useState<WishlistItem[]>([])
  const [wishlistLoaded, setWishlistLoaded] = useState(false)
  const [statusMessage, setStatusMessage] = useState("")

  /*
   * localStorage sirf browser mount hone ke baad read hoga.
   */
  useEffect(() => {
    setItems(readWishlist())
    setWishlistLoaded(true)
  }, [])

  /*
   * Initial storage read complete hone ke baad hi changes save honge.
   */
  useEffect(() => {
    if (!wishlistLoaded) {
      return
    }

    saveWishlist(items)
  }, [items, wishlistLoaded])

  function removeItem(itemId: string) {
    const targetItem = items.find(
      (item) => item.id === itemId,
    )

    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== itemId),
    )

    if (targetItem) {
      setStatusMessage(
        `${targetItem.title} removed from wishlist.`,
      )
    }
  }

  function moveToCart(wishlistItem: WishlistItem) {
    const currentCart = readCart()

    const existingItemIndex = currentCart.findIndex(
      (cartItem) =>
        cartItem.id === wishlistItem.id &&
        cartItem.format === "paperback",
    )

    if (existingItemIndex >= 0) {
      const existingItem = currentCart[existingItemIndex]

      currentCart[existingItemIndex] = {
        ...existingItem,
        quantity: existingItem.quantity + 1,
      }
    } else {
      currentCart.push({
        id: wishlistItem.id,
        bookId: wishlistItem.id,
        slug: wishlistItem.slug,
        title: wishlistItem.title,
        author: wishlistItem.author,
        price: wishlistItem.price,
        cover: wishlistItem.cover,
        format: "paperback",
        quantity: 1,
      })
    }

    saveCart(currentCart)

    setItems((currentItems) =>
      currentItems.filter(
        (item) => item.id !== wishlistItem.id,
      ),
    )

    setStatusMessage(
      `${wishlistItem.title} moved to cart.`,
    )
  }

  function clearWishlist() {
    setItems([])
    setStatusMessage("Wishlist cleared.")
  }

  if (!wishlistLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050510] px-4 text-slate-100">
        <div
          className="flex items-center gap-3 text-slate-400"
          role="status"
          aria-live="polite"
        >
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
          Loading wishlist…
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#050510] px-4 py-16 text-slate-100 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Saved discoveries
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white sm:text-5xl">
                Wishlist
              </h1>

              <p className="mt-3 max-w-2xl text-slate-400">
                Keep your favourite books together and move them to
                the cart when you are ready.
              </p>

              <p className="mt-2 text-sm text-slate-500">
                {items.length}{" "}
                {items.length === 1 ? "saved book" : "saved books"}
              </p>
            </div>

            {items.length > 0 && (
              <button
                type="button"
                onClick={clearWishlist}
                className="rounded-xl border border-red-300/20 px-4 py-2.5 text-sm font-semibold text-red-300 transition hover:bg-red-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
              >
                Clear Wishlist
              </button>
            )}
          </div>
        </header>

        <p
          className="sr-only"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {statusMessage}
        </p>

        {items.length === 0 ? (
          <section className="flex min-h-96 flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-300/20 bg-slate-950/40 px-6 text-center">
            <Heart
              className="mb-5 h-14 w-14 text-slate-600"
              aria-hidden="true"
            />

            <h2 className="text-2xl font-bold text-white">
              Your wishlist is empty
            </h2>

            <p className="mt-3 max-w-md text-slate-400">
              Save books you want to revisit, then find them here
              whenever you return.
            </p>

            <Link
              href="/shop"
              className="mt-7 rounded-xl bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
            >
              Explore Books
            </Link>
          </section>
        ) : (
          <section
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            aria-label="Wishlist books"
          >
            {items.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-cyan-300/10 bg-slate-950/65 p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-300/40"
              >
                <Link
                  href={
                    item.slug
                      ? `/shop/${item.slug}`
                      : "/shop"
                  }
                  className="block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-xl bg-indigo-950/30">
                    {item.cover ? (
                      <img
                        src={item.cover}
                        alt={`Cover of ${item.title}`}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(103,232,249,0.15),transparent_65%)]">
                        <Heart
                          className="h-14 w-14 text-cyan-300/40"
                          aria-hidden="true"
                        />
                      </div>
                    )}
                  </div>

                  <h2 className="mt-5 line-clamp-2 text-lg font-semibold text-white transition group-hover:text-amber-300">
                    {item.title}
                  </h2>
                </Link>

                <p className="mt-2 text-sm text-slate-400">
                  {item.author}
                </p>

                <p className="mt-4 text-xl font-bold text-amber-300">
                  {formatPrice(item.price)}
                </p>

                <div className="mt-auto grid gap-2 pt-6">
                  <button
                    type="button"
                    onClick={() => moveToCart(item)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-amber-300 px-4 py-3 font-semibold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                    aria-label={`Move ${item.title} to cart`}
                  >
                    <ShoppingCart
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                    Move to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="flex items-center justify-center gap-2 rounded-xl border border-red-300/20 px-4 py-3 font-semibold text-red-300 transition hover:bg-red-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                    aria-label={`Remove ${item.title} from wishlist`}
                  >
                    <Trash2
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

        {items.length > 0 && (
          <div className="mt-10 text-center">
            <Link
              href="/shop"
              className="inline-flex rounded-xl border border-cyan-300/20 px-6 py-3 font-semibold text-cyan-200 transition hover:bg-cyan-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}