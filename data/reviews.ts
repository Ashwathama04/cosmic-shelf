"use client"

export interface Review {
  id: string
  name: string
  role: string
  rating: number
  title: string
  content: string
  date: string
}

export const reviews: Review[] = [
  {
    id: "1",
    name: "Ananya S.",
    role: "Reader",
    rating: 5,
    title: "Transcendent storytelling",
    content: "The Stardust Chronicles transported me to another galaxy. The imagery was so vivid I could feel the stars. A masterpiece of cosmic fiction!",
    date: "2024-11-15",
  },
  {
    id: "2",
    name: "Rahul K.",
    role: "Reader",
    rating: 4.5,
    title: "Perfect for astrology lovers",
    content: "Astro Paths bridged the gap between ancient wisdom and modern astronomy beautifully. Essential reading for anyone curious about the cosmos.",
    date: "2024-10-22",
  },
  {
    id: "3",
    name: "Priya R.",
    role: "Developer",
    rating: 5,
    title: "Exactly what I needed",
    content: "Codex Umbra changed how I think about system design. The philosophical approach to coding is refreshing and practical.",
    date: "2023-08-10",
  },
  {
    id: "4",
    name: "Vikram J.",
    role: "Spiritual seeker",
    rating: 4.8,
    title: "Karmic Cycles insightful",
    content: "Karmic Cycles helped me understand patterns in my life I'd never noticed before. The exercises are practical and transformative.",
    date: "2023-06-28",
  },
  {
    id: "5",
    name: "Sonia P.",
    role: "Reader",
    rating: 5,
    title: "Beautiful poetry, cosmic scope",
    content: "Stellar Poetry reaches places words rarely go. Each poem feels like a star being born in the expanse of my mind.",
    date: "2024-12-01",
  },
]