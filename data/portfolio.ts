"use client"

export interface Project {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  longDescription: string
  category: "web" | "software" | "game"
  technologies: string[]
  github: string
  demoUrl?: string
  image: string
  year: number
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "cosmic-shelf",
    title: "Cosmic Shelf",
    tagline: "A cosmic universe for books, games, and software",
    description: "The website you're currently exploring.",
    longDescription: "A multi-page immersive website combining a 3D solar system, online bookstore, game portfolio, and admin dashboard. Built with Next.js 15, Three.js, and Tailwind CSS.",
    category: "web",
    technologies: ["Next.js 15", "React", "Three.js", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/harshprajapati/cosmic-shelf",
    image: "/assets/projects/cosmic-shelf.png",
    year: 2026,
  },
  {
    id: "2",
    slug: "astro-dashboard",
    title: "Astro Dashboard",
    tagline: "Interactive astronomy dashboard",
    description: "A real-time dashboard for tracking celestial events.",
    longDescription: "A data visualization dashboard displaying planetary positions, meteor showers, and astronomical events with live data integration.",
    category: "software",
    technologies: ["React", "D3.js", "TypeScript", "WebGL"],
    github: "https://github.com/harshprajapati/astro-dashboard",
    image: "/assets/projects/astro-dashboard.png",
    year: 2025,
  },
  {
    id: "3",
    slug: "nova-player",
    title: "Nova Player",
    tagline: "Next-generation media player",
    description: "A beautifully designed media player with cosmic themes.",
    longDescription: "A feature-rich media player with visualizations, theme customization, and cross-platform support.",
    category: "software",
    technologies: ["React", "Framer Motion", "HTML5"],
    github: "https://github.com/harshprajapati/nova-player",
    image: "/assets/projects/nova-player.png",
    year: 2025,
  },
  {
    id: "4",
    slug: "stellar-garden",
    title: "Stellar Garden",
    tagline: "A virtual plant-growing experience",
    description: "Grow digital plants in a cosmic environment.",
    longDescription: "An interactive web application where you can grow and care for digital plants that respond to cosmic cycles and user interaction.",
    category: "game",
    technologies: ["React Three Fiber", "Three.js", "React"],
    github: "https://github.com/harshprajapati/stellar-garden",
    image: "/assets/projects/stellar-garden.png",
    year: 2024,
  },
  {
    id: "5",
    slug: "quantum-portal",
    title: "Quantum Portal",
    tagline: "Time travel simulation",
    description: "Explore the concept of time through interactive visualizations.",
    longDescription: "An interactive exploration of time dilation and relativistic effects through visual simulations and interactive parameters.",
    category: "software",
    technologies: ["Three.js", "React", "GSAP"],
    github: "https://github.com/harshprajapati/quantum-portal",
    image: "/assets/projects/quantum-portal.png",
    year: 2024,
  },
]

export interface Skill {
  name: string
  level: "beginner" | "intermediate" | "advanced" | "expert"
}

export const skills: Skill[] = [
  { name: "React", level: "expert" },
  { name: "Next.js", level: "expert" },
  { name: "TypeScript", level: "expert" },
  { name: "Three.js", level: "advanced" },
  { name: "Tailwind CSS", level: "expert" },
  { name: "Framer Motion", level: "advanced" },
  { name: "Python", level: "intermediate" },
  { name: "CSS/SCSS", level: "expert" },
  { name: "Git", level: "expert" },
  { name: "UI/UX Design", level: "advanced" },
]