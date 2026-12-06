"use client"

import Link from "next/link"
import { books, categories } from "@/data/books"

export default function CategoriesPage() {
  return (
    <section className="py-16 lg:py-24" aria-labelledby="categories-page">
      <div className="max-w-7xl mx-auto">

        <h2 id="categories-page" className="text-4xl font-bold text-[var(--cosmic-foreground)] mb-12">
          Browse by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group round-xl p-5 bg-[var(--cosmic-deep)] border border-[var(--cosmic-cyan)]/10 hover:border-[var(--cosmic-gold)]/30 transition-colors cursor-pointer"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: "var(--cosmic-indigo)" }}
              >
                <svg
                  className="w-5 h-5 text-[var(--cosmic-gold)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h3 className="text-base font-medium text-[var(--cosmic-foreground)] group-hover:text-[var(--cosmic-gold)] transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-[var(--cosmic-muted)]">
                {books.filter((b) => b.category === category.slug).length} items
              </p>
              <Link
                href={`/shop?category=${category.slug}`}
                className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-md text-sm font-medium bg-[var(--cosmic-indigo)]/20 text-[var(--cosmic-gold)] hover:bg-[var(--cosmic-amber)] transition-colors"
                aria-label={`View ${category.name} books`}
              >
                View all
              </Link>
            </div>
          ))}
        </div>

        {/* All books grid */}
        <div>
          <h3 className="text-2xl font-bold text-[var(--cosmic-foreground)] mb-6">
            All Books
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {books.map((book) => {
              // Only show books matching any category
              const hasCategory = categories.some((cat) => book.category === cat.slug)
              if (hasCategory) {
                return (
                  <div
                    key={book.id}
                    className="group round-xl p-4 bg-[var(--cosmic-deep)] border border-[var(--cosmic-cyan)]/10 hover:border-[var(--cosmic-gold)]/30 transition-colors cursor-pointer"
                  >
                    <img
                      src={`/assets/covers/${book.slug}.svg`}
                      alt={book.title}
                      className="w-full h-24 object-cover mb-3 transition-opacity duration-300"
                    />
                    <h3 className="text-sm font-medium text-[var(--cosmic-foreground)] group-hover:text-[var(--cosmic-gold)] transition-colors">
                      {book.title}
                    </h3>
                    <p className="text-xs text-[var(--cosmic-muted)]">
                      {book.author}
                    </p>
                    <p className="text-xs text-[var(--cosmic-muted)]">
                      {book.price}
                    </p>
                  </div>
                )
              }
              return null
            })}
          </div>
        </div>

      </div>
    </section>
  )
}