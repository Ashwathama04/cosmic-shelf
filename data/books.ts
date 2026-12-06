"use client"

import type { ReactNode } from "react"

export interface Book {
  id: string
  slug: string
  title: string
  author: string
  category: string
  price: string
  rating: number
  description: string
  stock: string
  format: "paperback" | "hardcover" | "e-book"
  cover: string
  specs: {
    pages: number
    publisher: string
    published: string
  }
}

export const books: Book[] = [
  {
    id: "1",
    slug: "the-stardust-chronicles",
    title: "The Stardust Chronicles",
    author: "Aisha Patel",
    category: "Fiction",
    price: "₹499",
    rating: 4.8,
    description: "An epic tale of love and loss set against the backdrop of a distant galaxy. Winner of the Golden Quill Award.",
    stock: "In Stock",
    format: "paperback",
    cover: "/assets/covers/stardust-chronicles.svg",
    specs: {
      pages: 352,
      publisher: "Luna Press",
      published: "2023",
    },
  },
  {
    id: "2",
    slug: "neon-nights",
    title: "Neon Nights",
    author: "Rohit Sharma",
    category: "Fiction",
    price: "₹599",
    rating: 4.5,
    description: "A cyberpunk thriller that pulses through the neon-lit streets of a futuristic Mumbai.",
    stock: "Only 3 left",
    format: "hardcover",
    cover: "/assets/covers/neon-nights.svg",
    specs: {
      pages: 288,
      publisher: "Neon Books",
      published: "2024",
    },
  },
  {
    id: "3",
    slug: "astro-paths",
    title: "Astro Paths",
    author: "Dr. Maya Iyer",
    category: "Astrology",
    price: "₹399",
    rating: 4.9,
    description: "Ancient wisdom meets modern astronomy. A comprehensive guide to reading the stars in the digital age.",
    stock: "In Stock",
    format: "paperback",
    cover: "/assets/covers/astro-paths.svg",
    specs: {
      pages: 412,
      publisher: "Zodiac Press",
      published: "2022",
    },
  },
  {
    id: "4",
    slug: "karmic-cycles",
    title: "Karmic Cycles",
    author: "Vikram Singh",
    category: "Spirituality",
    price: "₹449",
    rating: 4.7,
    description: "Explore the intricate web of cause and effect across lifetimes. Practical exercises for spiritual growth.",
    stock: "Out of Stock",
    format: "paperback",
    cover: "/assets/covers/karmic-cycles.svg",
    specs: {
      pages: 304,
      publisher: "Inner Light Books",
      published: "2021",
    },
  },
  {
    id: "5",
    slug: "codex-umbra",
    title: "Codex Umbra",
    author: "Elena Rodriguez",
    category: "Programming",
    price: "₹799",
    rating: 4.6,
    description: "Deep dives into system architecture, design patterns, and the philosophy of code. For the curious programmer.",
    stock: "In Stock",
    format: "hardcover",
    cover: "/assets/covers/codex-umbra.svg",
    specs: {
      pages: 520,
      publisher: "TechRealm",
      published: "2023",
    },
  },
  {
    id: "6",
    slug: "silicon-sutras",
    title: "Silicon Sutras",
    author: "Priya Menon",
    category: "Technology",
    price: "₹649",
    rating: 4.4,
    description: "The intersection of technology and consciousness. Exploring how AI reshapes our understanding of mind.",
    stock: "In Stock",
    format: "e-book",
    cover: "/assets/covers/silicon-sutras.svg",
    specs: {
      pages: 384,
      publisher: "Digital Sage",
      published: "2024",
    },
  },
  {
    id: "7",
    slug: "cosmic-comics",
    title: "Cosmic Comics",
    author: "Karan Oberoi",
    category: "Comics and Manga",
    price: "₹349",
    rating: 4.3,
    description: "Adventure, humor, and heroism in a universe of your own creation. Collect them all!",
    stock: "In Stock",
    format: "paperback",
    cover: "/assets/covers/cosmic-comics.svg",
    specs: {
      pages: 192,
      publisher: "Starfall Comics",
      published: "2023",
    },
  },
  {
    id: "8",
    slug: "sacred-journals",
    title: "Sacred Journals",
    author: "The Cosmic Shelf Team",
    category: "Journals and Stationery",
    price: "₹299",
    rating: 4.5,
    description: "Guided journals for reflection, intention-setting, and tracking your cosmic journey. Beautifully designed for daily use.",
    stock: "In Stock",
    format: "paperback",
    cover: "/assets/covers/sacred-journals.svg",
    specs: {
      pages: 160,
      publisher: "Lotus Notes",
      published: "2024",
    },
  },
  {
    id: "9",
    slug: "stellar-poetry",
    title: "Stellar Poetry",
    author: "Aditi Narayan",
    category: "Poetry",
    price: "₹329",
    rating: 4.9,
    description: "Cosmic verses that reach beyond the atmosphere. A collection of earthbound and otherworldly poems.",
    stock: "In Stock",
    format: "paperback",
    cover: "/assets/covers/stellar-poetry.svg",
    specs: {
      pages: 128,
      publisher: "Verse Press",
      published: "2022",
    },
  },
  {
    id: "10",
    slug: "quantum-quest",
    title: "Quantum Quest",
    author: "Dr. Sandeep Kulkarni",
    category: "Science and Space",
    price: "₹549",
    rating: 4.7,
    description: "Journey through the mind-bending world of quantum physics, made accessible for the curious lay reader.",
    stock: "In Stock",
    format: "hardcover",
    cover: "/assets/covers/quantum-quest.svg",
    specs: {
      pages: 448,
      publisher: "Orbit Books",
      published: "2023",
    },
  },
  {
    id: "11",
    slug: "ancient-wisdom",
    title: "Ancient Wisdom",
    author: "Sunita Desai",
    category: "Astrology",
    price: "₹379",
    rating: 4.6,
    description: "Timeless teachings from the Vedas and Upanishads, translated for the modern seeker.",
    stock: "In Stock",
    format: "paperback",
    cover: "/assets/covers/ancient-wisdom.svg",
    specs: {
      pages: 280,
      publisher: "Sanskrit Studies",
      published: "2021",
    },
  },
  {
    id: "12",
    slug: "dev-tools",
    title: "Dev Tools",
    author: "Sameer Ahmed",
    category: "Programming",
    price: "₹479",
    rating: 4.5,
    description: "A practical toolkit for modern web development. From setup to deployment, streamline your workflow.",
    stock: "In Stock",
    format: "paperback",
    cover: "/assets/covers/dev-tools.svg",
    specs: {
      pages: 240,
      publisher: "CodeJar",
      published: "2023",
    },
  },
  {
    id: "13",
    slug: "memory-palace",
    title: "The Memory Palace",
    author: "Nandini Iyer",
    category: "Journals and Stationery",
    price: "₹389",
    rating: 4.8,
    description: "A guided journal for memorizing things that matter—from phone numbers to poetic verses. Space-themed prompts included.",
    stock: "In Stock",
    format: "paperback",
    cover: "/assets/covers/memory-palace.svg",
    specs: {
      pages: 200,
      publisher: "Mindscape Press",
      published: "2024",
    },
  },
  {
    id: "14",
    slug: "galactic-gardening",
    title: "Galactic Gardening",
    author: "Paul Williams",
    category: "Spirituality",
    price: "₹429",
    rating: 4.4,
    description: "Cultivating mindfulness and growth, both in the garden and within. Earth-care as soul-care.",
    stock: "In Stock",
    format: "hardcover",
    cover: "/assets/covers/galactic-gardening.svg",
    specs: {
      pages: 336,
      publisher: "EarthHeart",
      published: "2023",
    },
  },
  {
    id: "15",
    slug: "oracle-nights",
    title: "Oracle Nights",
    author: "Kiara Singh",
    category: "Astrology",
    price: "₹419",
    rating: 4.5,
    description: "A modern oracle deck and guidebook for connecting with the rhythms of the night sky.",
    stock: "Only 2 left",
    format: "paperback",
    cover: "/assets/covers/oracle-nights.svg",
    specs: {
      pages: 224,
      publisher: "Starlight Publishing",
      published: "2024",
    },
  },
  {
    id: "16",
    slug: "indie-games-art",
    title: "Indie Games Art",
    author: "Maya Chronicles",
    category: "Comics and Manga",
    price: "₹399",
    rating: 4.6,
    description: "The art of independent game development. Concept art, dev notes, and the philosophy of playful interaction.",
    stock: "In Stock",
    format: "paperback",
    cover: "/assets/covers/indie-games-art.svg",
    specs: {
      pages: 256,
      publisher: "Pixel Press",
      published: "2023",
    },
  },
  {
    id: "17",
    slug: "space-engineers",
    title: "Space Engineers",
    author: "The Cosmic Shelf Team",
    category: "Technology",
    price: "₹699",
    rating: 4.7,
    description: "A technical exploration of orbital mechanics, ship design, and the software that powers our cosmic dreams.",
    stock: "In Stock",
    format: "hardcover",
    cover: "/assets/covers/space-engineers.svg",
    specs: {
      pages: 480,
      publisher: "Orbit Books",
      published: "2024",
    },
  },
  {
    id: "18",
    slug: "the-astro-logos",
    title: "The Astro Logos",
    author: "Arjun Malhotra",
    category: "Astrology",
    price: "₹359",
    rating: 4.3,
    description: "Star language for the modern mind. Decoding the symbolic language of planets and houses.",
    stock: "In Stock",
    format: "paperback",
    cover: "/assets/covers/the-astro-logos.svg",
    specs: {
      pages: 320,
      publisher: "Zodiac Press",
      published: "2022",
    },
  },
]

export interface Category {
  id: string
  name: string
  slug: string
}

export const categories: Category[] = [
  { id: "1", name: "Fiction", slug: "fiction" },
  { id: "2", name: "Novels", slug: "novels" },
  { id: "3", name: "Astrology", slug: "astrology" },
  { id: "4", name: "Spirituality", slug: "spirituality" },
  { id: "5", name: "Science and Space", slug: "science-and-space" },
  { id: "6", name: "Technology", slug: "technology" },
  { id: "7", name: "Programming", slug: "programming" },
  { id: "8", name: "Comics and Manga", slug: "comics-and-manga" },
  { id: "9", name: "Poetry", slug: "poetry" },
  { id: "10", name: "Journals and Stationery", slug: "journals-and-stationery" },
]

export interface FilterState {
  category?: string
  priceRange?: [string, string]
  rating?: number
  searchQuery?: string
  availability?: "in-stock" | "out-of-stock" | "all"
  sortBy?: "relevance" | "price-low" | "price-high" | "rating" | "newest"
}