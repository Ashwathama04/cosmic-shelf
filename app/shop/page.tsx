"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { Heart, Search, SlidersHorizontal, X } from "lucide-react"

import { books, categories } from "@/data/books"
import { useDebounce } from "@/hooks/use-debounce"

type Book = (typeof books)[number]

type Availability = "all" | "in-stock" | "out-of-stock"

type SortOption =
  | "relevance"
  | "price-low"
  | "price-high"
  | "rating"
  | "newest"

type FilterValues = {
  category: string
  minimumPrice: string
  maximumPrice: string
  rating: number | undefined
  searchQuery: string
  availability: Availability
  sortBy: SortOption
}

type WishlistItem = {
  id: string
  slug: string
  title: string
  author: string
  price: Book["price"]
  cover?: string
}

const BOOKS_PER_PAGE = 8

const DEFAULT_FILTERS: FilterValues = {
  category: "",
  minimumPrice: "",
  maximumPrice: "",
  rating: undefined,
  searchQuery: "",
  availability: "all",
  sortBy: "relevance",
}

function parsePrice(price: string | number) {
  if (typeof price === "number") {
    return price
  }

  const numericPrice = Number.parseFloat(
    String(price).replace(/[₹,\s]/g, ""),
  )

  return Number.isNaN(numericPrice) ? 0 : numericPrice
}

function formatPrice(price: string | number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(parsePrice(price))
}

function normaliseValue(value: string) {
  return value.trim().toLowerCase().replace(/[\s_]+/g, "-")
}

function isBookInStock(book: Book) {
  if (!("stock" in book) || typeof book.stock !== "string") {
    return true
  }

  const stock = normaliseValue(book.stock)

  return (
    stock === "in-stock" ||
    stock === "available" ||
    stock === "limited-stock"
  )
}

function getBookCover(book: Book) {
  if (
    "cover" in book &&
    typeof book.cover === "string" &&
    book.cover.trim()
  ) {
    return book.cover
  }

  return `/assets/covers/${book.slug}.svg`
}

function readWishlist(): WishlistItem[] {
  if (typeof window === "undefined") {
    return []
  }

  try {
    const storedWishlist = window.localStorage.getItem(
      "cosmic-shelf-wishlist",
    )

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
    "cosmic-shelf-wishlist",
    JSON.stringify(items),
  )
}

export default function ShopPage() {
  const [filters, setFilters] =
    useState<FilterValues>(DEFAULT_FILTERS)
  const [page, setPage] = useState(1)
  const [wishlistIds, setWishlistIds] = useState<string[]>([])
  const [filtersVisible, setFiltersVisible] = useState(false)
  const [filtersInitialised, setFiltersInitialised] = useState(false)

  const debouncedSearchQuery = useDebounce(
    filters.searchQuery.trim(),
    300,
  )

  useEffect(() => {
    const searchParams = new URLSearchParams(
      window.location.search,
    )

    const category = searchParams.get("category") ?? ""
    const searchQuery =
      searchParams.get("search") ??
      searchParams.get("searchQuery") ??
      ""
    const availability = searchParams.get("availability")
    const sortBy = searchParams.get("sortBy")
    const ratingParameter = searchParams.get("rating")
    const minimumPrice = searchParams.get("minPrice") ?? ""
    const maximumPrice = searchParams.get("maxPrice") ?? ""

    const validAvailability: Availability =
      availability === "in-stock" ||
      availability === "out-of-stock"
        ? availability
        : "all"

    const validSortOption: SortOption =
      sortBy === "price-low" ||
      sortBy === "price-high" ||
      sortBy === "rating" ||
      sortBy === "newest"
        ? sortBy
        : "relevance"

    const parsedRating = ratingParameter
      ? Number(ratingParameter)
      : undefined

    setFilters({
      category,
      minimumPrice,
      maximumPrice,
      searchQuery,
      availability: validAvailability,
      sortBy: validSortOption,
      rating:
        parsedRating &&
        parsedRating >= 1 &&
        parsedRating <= 5
          ? parsedRating
          : undefined,
    })

    setFiltersInitialised(true)
  }, [])

  useEffect(() => {
    const wishlist = readWishlist()

    setWishlistIds(
      wishlist.map((item) => String(item.id)),
    )
  }, [])

  useEffect(() => {
    if (!filtersInitialised) {
      return
    }

    const searchParams = new URLSearchParams()

    if (filters.category) {
      searchParams.set("category", filters.category)
    }

    if (filters.searchQuery.trim()) {
      searchParams.set("search", filters.searchQuery.trim())
    }

    if (filters.minimumPrice) {
      searchParams.set("minPrice", filters.minimumPrice)
    }

    if (filters.maximumPrice) {
      searchParams.set("maxPrice", filters.maximumPrice)
    }

    if (filters.rating) {
      searchParams.set("rating", String(filters.rating))
    }

    if (filters.availability !== "all") {
      searchParams.set(
        "availability",
        filters.availability,
      )
    }

    if (filters.sortBy !== "relevance") {
      searchParams.set("sortBy", filters.sortBy)
    }

    const queryString = searchParams.toString()
    const nextUrl = queryString
      ? `${window.location.pathname}?${queryString}`
      : window.location.pathname

    window.history.replaceState(null, "", nextUrl)
  }, [filters, filtersInitialised])

  useEffect(() => {
    setPage(1)
  }, [
    debouncedSearchQuery,
    filters.category,
    filters.minimumPrice,
    filters.maximumPrice,
    filters.rating,
    filters.availability,
    filters.sortBy,
  ])

  const filteredAndSortedBooks = useMemo(() => {
    const minimumPrice = filters.minimumPrice
      ? Number(filters.minimumPrice)
      : undefined

    const maximumPrice = filters.maximumPrice
      ? Number(filters.maximumPrice)
      : undefined

    const searchQuery = debouncedSearchQuery.toLowerCase()

    const filteredBooks = books.filter((book) => {
      if (filters.category) {
        const bookCategory = normaliseValue(
          String(book.category),
        )
        const selectedCategory = normaliseValue(
          filters.category,
        )

        if (bookCategory !== selectedCategory) {
          return false
        }
      }

      if (searchQuery) {
        const searchableContent = [
          book.title,
          book.author,
          book.description,
          book.category,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()

        if (!searchableContent.includes(searchQuery)) {
          return false
        }
      }

      const bookPrice = parsePrice(book.price)

      if (
        minimumPrice !== undefined &&
        bookPrice < minimumPrice
      ) {
        return false
      }

      if (
        maximumPrice !== undefined &&
        bookPrice > maximumPrice
      ) {
        return false
      }

      if (
        filters.rating !== undefined &&
        book.rating < filters.rating
      ) {
        return false
      }

      const inStock = isBookInStock(book)

      if (
        filters.availability === "in-stock" &&
        !inStock
      ) {
        return false
      }

      if (
        filters.availability === "out-of-stock" &&
        inStock
      ) {
        return false
      }

      return true
    })

    return [...filteredBooks].sort((firstBook, secondBook) => {
      switch (filters.sortBy) {
        case "price-low":
          return (
            parsePrice(firstBook.price) -
            parsePrice(secondBook.price)
          )

        case "price-high":
          return (
            parsePrice(secondBook.price) -
            parsePrice(firstBook.price)
          )

        case "rating":
          return secondBook.rating - firstBook.rating

        case "newest":
          return String(secondBook.id).localeCompare(
            String(firstBook.id),
            undefined,
            { numeric: true },
          )

        case "relevance":
        default:
          return 0
      }
    })
  }, [
    debouncedSearchQuery,
    filters.availability,
    filters.category,
    filters.maximumPrice,
    filters.minimumPrice,
    filters.rating,
    filters.sortBy,
  ])

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredAndSortedBooks.length / BOOKS_PER_PAGE,
    ),
  )

  const safePage = Math.min(page, totalPages)

  const paginatedBooks = useMemo(() => {
    const startIndex = (safePage - 1) * BOOKS_PER_PAGE
    const endIndex = startIndex + BOOKS_PER_PAGE

    return filteredAndSortedBooks.slice(
      startIndex,
      endIndex,
    )
  }, [filteredAndSortedBooks, safePage])

  const activeFilterCount = useMemo(() => {
    let count = 0

    if (filters.category) count += 1
    if (filters.searchQuery.trim()) count += 1
    if (filters.minimumPrice || filters.maximumPrice) count += 1
    if (filters.rating) count += 1
    if (filters.availability !== "all") count += 1
    if (filters.sortBy !== "relevance") count += 1

    return count
  }, [filters])

  function updateFilters(
    updates: Partial<FilterValues>,
  ) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      ...updates,
    }))
  }

  function clearAllFilters() {
    setFilters(DEFAULT_FILTERS)
    setPage(1)
  }

  function toggleWishlist(book: Book) {
    const bookId = String(book.id)
    const currentWishlist = readWishlist()
    const alreadyWishlisted = currentWishlist.some(
      (item) => String(item.id) === bookId,
    )

    let nextWishlist: WishlistItem[]

    if (alreadyWishlisted) {
      nextWishlist = currentWishlist.filter(
        (item) => String(item.id) !== bookId,
      )
    } else {
      nextWishlist = [
        ...currentWishlist,
        {
          id: bookId,
          slug: book.slug,
          title: book.title,
          author: book.author,
          price: book.price,
          cover: getBookCover(book),
        },
      ]
    }

    saveWishlist(nextWishlist)

    setWishlistIds(
      nextWishlist.map((item) => String(item.id)),
    )
  }

  function removeFilter(filterName: keyof FilterValues) {
    switch (filterName) {
      case "category":
        updateFilters({ category: "" })
        break

      case "searchQuery":
        updateFilters({ searchQuery: "" })
        break

      case "minimumPrice":
      case "maximumPrice":
        updateFilters({
          minimumPrice: "",
          maximumPrice: "",
        })
        break

      case "rating":
        updateFilters({ rating: undefined })
        break

      case "availability":
        updateFilters({ availability: "all" })
        break

      case "sortBy":
        updateFilters({ sortBy: "relevance" })
        break
    }
  }

  return (
    <main className="min-h-screen bg-[#050510] px-4 py-16 text-slate-100 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Explore the collection
          </p>

          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            Book Universe
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Discover fiction, novels, astrology, technology,
            programming and other books curated for curious minds.
          </p>
        </header>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() =>
              setFiltersVisible((current) => !current)
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-300/20 bg-slate-950/60 px-4 py-3 font-medium text-cyan-100 md:hidden"
            aria-expanded={filtersVisible}
            aria-controls="shop-filters"
          >
            <SlidersHorizontal className="h-5 w-5" />
            Filters
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-amber-300 px-2 py-0.5 text-xs font-bold text-slate-950">
                {activeFilterCount}
              </span>
            )}
          </button>

          <p
            className="text-sm text-slate-400"
            aria-live="polite"
          >
            {filteredAndSortedBooks.length}{" "}
            {filteredAndSortedBooks.length === 1
              ? "book"
              : "books"}{" "}
            found
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-[280px_minmax(0,1fr)]">
          <aside
            id="shop-filters"
            className={`rounded-2xl border border-cyan-300/10 bg-slate-950/65 p-5 md:block md:self-start ${
              filtersVisible ? "block" : "hidden"
            }`}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-semibold text-white">
                Filter Books
              </h2>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-medium text-amber-300 transition hover:text-amber-200"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <label
                  htmlFor="book-search"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Search
                </label>

                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                    aria-hidden="true"
                  />

                  <input
                    id="book-search"
                    type="search"
                    value={filters.searchQuery}
                    onChange={(event) =>
                      updateFilters({
                        searchQuery: event.target.value,
                      })
                    }
                    placeholder="Title, author or keyword"
                    className="w-full rounded-xl border border-cyan-300/20 bg-indigo-950/25 py-3 pl-10 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="category-filter"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Category
                </label>

                <select
                  id="category-filter"
                  value={filters.category}
                  onChange={(event) =>
                    updateFilters({
                      category: event.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-cyan-300/20 bg-[#11112a] px-4 py-3 text-white outline-none transition focus:border-amber-300"
                >
                  <option value="">All Categories</option>

                  {categories.map((category) => (
                    <option key={String(category.id)} value={category.slug}>
                      {category.name}
                    </option>
                   ))}
                </select>
              </div>

              <fieldset>
                <legend className="mb-2 text-sm font-medium text-slate-200">
                  Price Range
                </legend>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="minimum-price"
                      className="mb-1 block text-xs text-slate-500"
                    >
                      Minimum
                    </label>

                    <input
                      id="minimum-price"
                      type="number"
                      min="0"
                      step="50"
                      inputMode="numeric"
                      value={filters.minimumPrice}
                      onChange={(event) =>
                        updateFilters({
                          minimumPrice: event.target.value,
                        })
                      }
                      placeholder="₹0"
                      className="w-full rounded-xl border border-cyan-300/20 bg-indigo-950/25 px-3 py-3 text-white outline-none focus:border-amber-300"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="maximum-price"
                      className="mb-1 block text-xs text-slate-500"
                    >
                      Maximum
                    </label>

                    <input
                      id="maximum-price"
                      type="number"
                      min="0"
                      step="50"
                      inputMode="numeric"
                      value={filters.maximumPrice}
                      onChange={(event) =>
                        updateFilters({
                          maximumPrice: event.target.value,
                        })
                      }
                      placeholder="₹2000"
                      className="w-full rounded-xl border border-cyan-300/20 bg-indigo-950/25 px-3 py-3 text-white outline-none focus:border-amber-300"
                    />
                  </div>
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="rating-filter"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Minimum Rating
                </label>

                <select
                  id="rating-filter"
                  value={filters.rating ?? ""}
                  onChange={(event) =>
                    updateFilters({
                      rating: event.target.value
                        ? Number(event.target.value)
                        : undefined,
                    })
                  }
                  className="w-full rounded-xl border border-cyan-300/20 bg-[#11112a] px-4 py-3 text-white outline-none focus:border-amber-300"
                >
                  <option value="">Any rating</option>
                  <option value="5">5 stars</option>
                  <option value="4">4 stars and above</option>
                  <option value="3">3 stars and above</option>
                  <option value="2">2 stars and above</option>
                  <option value="1">1 star and above</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="availability-filter"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Availability
                </label>

                <select
                  id="availability-filter"
                  value={filters.availability}
                  onChange={(event) =>
                    updateFilters({
                      availability:
                        event.target.value as Availability,
                    })
                  }
                  className="w-full rounded-xl border border-cyan-300/20 bg-[#11112a] px-4 py-3 text-white outline-none focus:border-amber-300"
                >
                  <option value="all">All availability</option>
                  <option value="in-stock">In stock</option>
                  <option value="out-of-stock">
                    Out of stock
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="sort-filter"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Sort By
                </label>

                <select
                  id="sort-filter"
                  value={filters.sortBy}
                  onChange={(event) =>
                    updateFilters({
                      sortBy: event.target
                        .value as SortOption,
                    })
                  }
                  className="w-full rounded-xl border border-cyan-300/20 bg-[#11112a] px-4 py-3 text-white outline-none focus:border-amber-300"
                >
                  <option value="relevance">Relevance</option>
                  <option value="price-low">
                    Price: Low to High
                  </option>
                  <option value="price-high">
                    Price: High to Low
                  </option>
                  <option value="rating">
                    Highest Rated
                  </option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="mb-3 text-sm font-medium text-white">
                  Active Filters
                </h3>

                <div className="flex flex-wrap gap-2">
                  {filters.searchQuery.trim() && (
                    <FilterChip
                      label={`Search: ${filters.searchQuery}`}
                      onRemove={() =>
                        removeFilter("searchQuery")
                      }
                    />
                  )}

                  {filters.category && (
                    <FilterChip
                      label={`Category: ${filters.category}`}
                      onRemove={() =>
                        removeFilter("category")
                      }
                    />
                  )}

                  {(filters.minimumPrice ||
                    filters.maximumPrice) && (
                    <FilterChip
                      label={`Price: ${
                        filters.minimumPrice
                          ? `₹${filters.minimumPrice}`
                          : "₹0"
                      }–${
                        filters.maximumPrice
                          ? `₹${filters.maximumPrice}`
                          : "Any"
                      }`}
                      onRemove={() =>
                        removeFilter("minimumPrice")
                      }
                    />
                  )}

                  {filters.rating && (
                    <FilterChip
                      label={`${filters.rating}+ stars`}
                      onRemove={() => removeFilter("rating")}
                    />
                  )}

                  {filters.availability !== "all" && (
                    <FilterChip
                      label={
                        filters.availability === "in-stock"
                          ? "In stock"
                          : "Out of stock"
                      }
                      onRemove={() =>
                        removeFilter("availability")
                      }
                    />
                  )}

                  {filters.sortBy !== "relevance" && (
                    <FilterChip
                      label={`Sort: ${filters.sortBy}`}
                      onRemove={() => removeFilter("sortBy")}
                    />
                  )}
                </div>
              </div>
            )}
          </aside>

          <div className="min-w-0">
            {paginatedBooks.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {paginatedBooks.map((book) => {
                    const wishlisted = wishlistIds.includes(
                      String(book.id),
                    )
                    const inStock = isBookInStock(book)

                    return (
                      <article
                        key={book.id}
                        className="group overflow-hidden rounded-2xl border border-cyan-300/10 bg-slate-950/65 p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-300/40"
                      >
                        <Link
                          href={`/shop/${book.slug}`}
                          className="block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                        >
                          <div className="relative mb-5 aspect-[3/4] overflow-hidden rounded-xl bg-[linear-gradient(135deg,#4a2c6a_0%,#2d1b4e_100%)]">
                            <img
                              src={getBookCover(book)}
                              alt={`Cover of ${book.title}`}
                              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />

                            <span
                              className={`absolute left-3 top-3 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur ${
                                inStock
                                  ? "border-emerald-300/20 bg-emerald-950/75 text-emerald-200"
                                  : "border-red-300/20 bg-red-950/75 text-red-200"
                              }`}
                            >
                              {inStock
                                ? "In Stock"
                                : "Out of Stock"}
                            </span>
                          </div>

                          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
                            {book.category}
                          </p>

                          <h2 className="line-clamp-2 text-lg font-semibold text-white transition group-hover:text-amber-300">
                            {book.title}
                          </h2>
                        </Link>

                        <p className="mt-2 text-sm text-slate-400">
                          {book.author}
                        </p>

                        <div
                          className="mt-4 flex items-center gap-2"
                          aria-label={`${book.rating.toFixed(
                            1,
                          )} out of 5 rating`}
                        >
                          <div
                            className="flex gap-1"
                            aria-hidden="true"
                          >
                            {[1, 2, 3, 4, 5].map(
                              (ratingNumber) => (
                                <span
                                  key={ratingNumber}
                                  className={`h-2.5 w-2.5 rounded-full ${
                                    ratingNumber <=
                                    Math.round(book.rating)
                                      ? "bg-amber-300"
                                      : "bg-slate-700"
                                  }`}
                                />
                              ),
                            )}
                          </div>

                          <span className="text-xs text-slate-400">
                            {book.rating.toFixed(1)}
                          </span>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3">
                          <p className="text-xl font-bold text-amber-300">
                            {formatPrice(book.price)}
                          </p>

                          <button
                            type="button"
                            onClick={() =>
                              toggleWishlist(book)
                            }
                            aria-label={
                              wishlisted
                                ? `Remove ${book.title} from wishlist`
                                : `Add ${book.title} to wishlist`
                            }
                            aria-pressed={wishlisted}
                            className="rounded-lg border border-white/10 p-2.5 text-slate-300 transition hover:border-rose-300/40 hover:text-rose-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                          >
                            <Heart
                              className={`h-5 w-5 ${
                                wishlisted
                                  ? "fill-rose-400 text-rose-400"
                                  : ""
                              }`}
                            />
                          </button>
                        </div>

                        <Link
                          href={`/shop/${book.slug}`}
                          className="mt-5 block rounded-xl bg-amber-300 px-4 py-3 text-center font-semibold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                        >
                          View Book
                        </Link>
                      </article>
                    )
                  })}
                </div>

                {totalPages > 1 && (
                  <nav
                    className="mt-10 flex flex-wrap items-center justify-center gap-3"
                    aria-label="Shop pagination"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setPage((currentPage) =>
                          Math.max(1, currentPage - 1),
                        )
                      }
                      disabled={safePage === 1}
                      className="rounded-lg border border-cyan-300/20 bg-indigo-950/20 px-4 py-2 text-slate-200 transition hover:bg-cyan-300/10 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>

                    <span className="min-w-28 text-center text-sm text-slate-400">
                      Page {safePage} of {totalPages}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setPage((currentPage) =>
                          Math.min(
                            totalPages,
                            currentPage + 1,
                          ),
                        )
                      }
                      disabled={safePage === totalPages}
                      className="rounded-lg border border-cyan-300/20 bg-indigo-950/20 px-4 py-2 text-slate-200 transition hover:bg-cyan-300/10 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </nav>
                )}
              </>
            ) : (
              <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border border-dashed border-cyan-300/20 bg-slate-950/40 px-6 text-center">
                <Search className="mb-4 h-10 w-10 text-slate-600" />

                <h2 className="text-xl font-semibold text-white">
                  No books found
                </h2>

                <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
                  No books match the selected filters. Try
                  changing your search, category, price or rating.
                </p>

                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 rounded-xl bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

function FilterChip({
  label,
  onRemove,
}: {
  label: string
  onRemove: () => void
}) {
  return (
    <span className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-cyan-300/10 px-2.5 py-1.5 text-xs text-cyan-200">
      <span className="truncate">{label}</span>

      <button
        type="button"
        onClick={onRemove}
        className="shrink-0 rounded p-0.5 transition hover:bg-white/10"
        aria-label={`Remove ${label} filter`}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </span>
  )
}