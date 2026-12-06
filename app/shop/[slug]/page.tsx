"use client"

import Link from "next/link"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import { Heart, Minus, Plus, ShoppingCart } from "lucide-react"
import { useMemo, useState } from "react"

import { books } from "@/data/books"
import { useToast } from "@/components/ui/use-toast"

type BookPrice = string | number

type CartItem = {
  id: string
  slug: string
  title: string
  author: string
  price: BookPrice
  cover: string
  format: string
  quantity: number
}

function formatPrice(price: BookPrice) {
  const numericPrice =
    typeof price === "number"
      ? price
      : Number.parseFloat(price.replace(/[₹,\s]/g, ""))

  if (Number.isNaN(numericPrice)) {
    return String(price)
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(numericPrice)
}

function readCart(): CartItem[] {
  if (typeof window === "undefined") {
    return []
  }

  try {
    const storedCart = window.localStorage.getItem("cosmic-shelf-cart")

    if (!storedCart) {
      return []
    }

    const parsedCart: unknown = JSON.parse(storedCart)

    return Array.isArray(parsedCart) ? (parsedCart as CartItem[]) : []
  } catch {
    return []
  }
}

function saveCart(cart: CartItem[]) {
  window.localStorage.setItem("cosmic-shelf-cart", JSON.stringify(cart))
}

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>()
  const searchParams = useSearchParams()
  const router = useRouter()
  const { toast } = useToast()

  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug
  const bookId = searchParams.get("id")

  const targetBook = useMemo(() => {
    const bookBySlug = books.find((book) => book.slug === slug)

    if (bookBySlug) {
      return bookBySlug
    }

    if (bookId) {
      return books.find((book) => String(book.id) === bookId)
    }

    return undefined
  }, [bookId, slug])

  const [quantity, setQuantity] = useState(1)
  const [selectedFormat, setSelectedFormat] = useState<
    "paperback" | "hardcover" | "e-book"
  >("paperback")
  const [wishlisted, setWishlisted] = useState(false)

  if (!targetBook) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050510] px-4 py-24">
        <section className="max-w-lg text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Lost in space
          </p>

          <h1 className="text-4xl font-bold text-red-400">
            404 - Book Not Found
          </h1>

          <p className="mt-4 text-slate-400">
            The book &quot;{slug}&quot; could not be found in this
            universe.
          </p>

          <Link
            href="/shop"
            className="mt-7 inline-flex rounded-xl bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition-colors hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          >
            Go to Book Universe
          </Link>
        </section>
      </main>
    )
  }

 const {
  id,
  slug: bookSlug,
  title,
  author,
  category,
  price,
  rating,
  description,
  stock,
  format,
  cover,
  specs,
} = targetBook

  const currentFormat =
    selectedFormat === "paperback" && format
      ? String(format).toLowerCase()
      : selectedFormat

  const relatedBooks = books
    .filter(
      (book) =>
        book.category === category && String(book.id) !== String(id),
    )
    .slice(0, 4)

  const isInStock =
    typeof stock !== "string" ||
    stock.toLowerCase() === "in stock" ||
    stock.toLowerCase() === "available"

  function handleAddToCart() {
    if (!isInStock) {
      toast({
        title: "Book unavailable",
        description: `"${title}" is currently out of stock.`,
        variant: "destructive",
      })
      return
    }

    const currentCart = readCart()
    const existingItemIndex = currentCart.findIndex(
      (item) =>
        String(item.id) === String(id) &&
        item.format === currentFormat,
    )

    if (existingItemIndex >= 0) {
      const existingItem = currentCart[existingItemIndex]

      currentCart[existingItemIndex] = {
        ...existingItem,
        quantity: existingItem.quantity + quantity,
      }
    } else {
      currentCart.push({
       id: String(id),
         slug: bookSlug,
           title,
            author,
            price,
           cover,
          format: currentFormat,
        quantity,
       })
    }

    saveCart(currentCart)

    toast({
      title: "Added to Cart",
      description: `${quantity} × "${title}" added to your cart.`,
    })
  }

  function handleWishlist() {
    setWishlisted((current) => !current)

    toast({
      title: wishlisted
        ? "Removed from Wishlist"
        : "Added to Wishlist",
      description: wishlisted
        ? `"${title}" was removed from your wishlist.`
        : `"${title}" was added to your wishlist.`,
    })
  }

  function handleBuyNow() {
    handleAddToCart()

    if (isInStock) {
      router.push("/checkout")
    }
  }

  return (
    <main className="min-h-screen bg-[#050510] px-4 py-16 text-slate-100 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <nav
          className="mb-8 rounded-xl border border-cyan-300/10 bg-slate-950/60 p-4"
          aria-label="Breadcrumb"
        >
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-amber-300"
              >
                Home
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li>
              <Link
                href="/shop"
                className="transition-colors hover:text-amber-300"
              >
                Book Shop
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li
              className="max-w-xs truncate text-slate-200"
              aria-current="page"
            >
              {title}
            </li>
          </ol>
        </nav>

        <section
          className="grid gap-10 lg:grid-cols-2"
          aria-labelledby="product-detail-title"
        >
          <div>
            <div className="mb-6 overflow-hidden rounded-2xl border border-cyan-300/10 bg-indigo-950/20 p-6">
              <img
                src={cover || `/assets/covers/${bookSlug}.svg`}
                alt={`Cover of ${title}`}
                className="mx-auto h-[420px] w-full object-contain"
              />
            </div>

            {relatedBooks.length > 0 && (
              <div>
                <h2 className="mb-3 text-sm font-semibold text-slate-300">
                  More in {category}
                </h2>

                <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {relatedBooks.map((book) => (
                    <Link
                      key={book.id}
                      href={`/shop/${book.slug}`}
                      className="overflow-hidden rounded-xl border border-transparent bg-indigo-950/20 p-2 transition hover:border-cyan-300/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                    >
                      <img
                        src={
                          book.cover ||
                          `/assets/covers/${book.slug}.svg`
                        }
                        alt={`Cover of ${book.title}`}
                        className="h-24 w-full rounded-lg object-cover"
                      />

                      <p className="mt-2 truncate text-xs text-slate-300">
                        {book.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              {category}
            </p>

            <h1
              id="product-detail-title"
              className="text-3xl font-bold text-white sm:text-4xl"
            >
              {title}
            </h1>

            <p className="mt-3 text-lg text-slate-400">by {author}</p>

            <div
              className="mt-5 flex items-center gap-2"
              aria-label={`${rating} out of 5 rating`}
            >
              <div className="flex gap-1" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((number) => (
                  <span
                    key={number}
                    className={`h-2.5 w-2.5 rounded-full ${
                      number <= Math.round(rating)
                        ? "bg-amber-300"
                        : "bg-slate-700"
                    }`}
                  />
                ))}
              </div>

              <span className="text-sm text-slate-400">
                {rating.toFixed(1)}
              </span>
            </div>

            <p className="mt-6 text-3xl font-bold text-amber-300">
              {formatPrice(price)}
            </p>

            <div className="mt-7">
              <fieldset>
                <legend className="mb-3 text-sm font-medium text-white">
                  Format
                </legend>

                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      "paperback",
                      "hardcover",
                      "e-book",
                    ] as const
                  ).map((bookFormat) => {
                    const isSelected =
                      currentFormat === bookFormat

                    return (
                      <button
                        key={bookFormat}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedFormat(bookFormat)}
                        className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                          isSelected
                            ? "bg-amber-300 text-slate-950"
                            : "border border-cyan-300/20 bg-indigo-950/20 text-slate-200 hover:border-cyan-300/50"
                        }`}
                      >
                        {bookFormat === "e-book"
                          ? "e-Book"
                          : bookFormat === "hardcover"
                            ? "Hardcover"
                            : "Paperback"}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            </div>

            <div
              className={`mt-6 rounded-xl border p-4 ${
                isInStock
                  ? "border-emerald-300/20 bg-emerald-400/10 text-emerald-300"
                  : "border-red-300/20 bg-red-400/10 text-red-300"
              }`}
              role="status"
            >
              <span className="font-medium">
                Stock: {stock || "In Stock"}
              </span>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-medium text-white">
                Quantity
              </p>

              <div className="inline-flex items-center overflow-hidden rounded-xl border border-cyan-300/20 bg-indigo-950/20">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) =>
                      Math.max(1, current - 1),
                    )
                  }
                  disabled={quantity === 1}
                  className="flex h-11 w-11 items-center justify-center text-slate-200 transition hover:bg-cyan-300/10 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>

                <output
                  className="min-w-12 text-center font-semibold text-white"
                  aria-label={`Quantity: ${quantity}`}
                >
                  {quantity}
                </output>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) =>
                      Math.min(10, current + 1),
                    )
                  }
                  disabled={quantity === 10}
                  className="flex h-11 w-11 items-center justify-center text-slate-200 transition hover:bg-cyan-300/10 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!isInStock}
                className="flex items-center justify-center gap-2 rounded-xl bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </button>

              <button
                type="button"
                onClick={handleWishlist}
                aria-pressed={wishlisted}
                className="flex items-center justify-center gap-2 rounded-xl border border-rose-300/25 bg-slate-950/50 px-5 py-3 font-semibold text-rose-200 transition hover:bg-rose-300/10"
              >
                <Heart
                  className={`h-5 w-5 ${
                    wishlisted ? "fill-rose-400 text-rose-400" : ""
                  }`}
                />
                {wishlisted ? "Wishlisted" : "Add to Wishlist"}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!isInStock}
                className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2"
              >
                Buy Now
              </button>
            </div>

            <div className="mt-10 border-t border-white/10 pt-8">
              <h2 className="text-xl font-bold text-white">
                Description
              </h2>

              <p className="mt-4 leading-7 text-slate-400">
                {description}
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-8">
              <h2 className="text-xl font-bold text-white">
                About the Author
              </h2>

              <p className="mt-4 leading-7 text-slate-400">
                {author} is the author of this title. More verified
                author information can be added when the final product
                catalogue is connected.
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-8">
              <h2 className="text-xl font-bold text-white">
                Product Details
              </h2>

              <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div className="rounded-lg bg-white/5 p-4">
                  <dt className="font-medium text-slate-200">Pages</dt>
                  <dd className="mt-1 text-slate-400">
                    {specs?.pages ?? "Not specified"}
                  </dd>
                </div>

                <div className="rounded-lg bg-white/5 p-4">
                  <dt className="font-medium text-slate-200">
                    Publisher
                  </dt>
                  <dd className="mt-1 text-slate-400">
                    {specs?.publisher ?? "Not specified"}
                  </dd>
                </div>

                <div className="rounded-lg bg-white/5 p-4">
                  <dt className="font-medium text-slate-200">
                    Published
                  </dt>
                  <dd className="mt-1 text-slate-400">
                    {specs?.published ?? "Not specified"}
                  </dd>
                </div>

                <div className="rounded-lg bg-white/5 p-4">
                  <dt className="font-medium text-slate-200">Format</dt>
                  <dd className="mt-1 capitalize text-slate-400">
                    {currentFormat}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {relatedBooks.length > 0 && (
          <section
            className="mt-16 border-t border-white/10 pt-12"
            aria-labelledby="related-books-title"
          >
            <h2
              id="related-books-title"
              className="text-2xl font-bold text-white"
            >
              Related Books
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedBooks.map((relatedBook) => (
                <Link
                  key={relatedBook.id}
                  href={`/shop/${relatedBook.slug}`}
                  className="group rounded-2xl border border-cyan-300/10 bg-slate-950/65 p-4 transition hover:-translate-y-1 hover:border-amber-300/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <img
                    src={
                      relatedBook.cover ||
                      `/assets/covers/${relatedBook.slug}.svg`
                    }
                    alt={`Cover of ${relatedBook.title}`}
                    className="h-48 w-full rounded-xl object-cover"
                  />

                  <h3 className="mt-4 font-semibold text-white transition-colors group-hover:text-amber-300">
                    {relatedBook.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-amber-300">
                    {formatPrice(relatedBook.price)}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12">
          <Link
            href="/shop"
            className="inline-flex rounded-xl border border-cyan-300/20 px-5 py-3 font-semibold text-cyan-200 transition hover:bg-cyan-300/10"
          >
            ← Back to Book Shop
          </Link>
        </div>
      </div>
    </main>
  )
}