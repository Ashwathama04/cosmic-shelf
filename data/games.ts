"use client"

export interface Game {
  id: string
  slug: string
  title: string
  genre: string
  platform: "Web" | "Windows" | "Mac" | "Linux"
  status: "playable" | "in-development" | "completed"
  description: string
  cover: string
  technologyTags: string[]
}

export const games: Game[] = [
  {
    id: "1",
    slug: "asteroid-dodger",
    title: "Asteroid Dodger",
    genre: "Arcade",
    platform: "Web",
    status: "playable",
    description: "A fast-paced arcade game where you dodge incoming asteroids. How long can you survive?",
    cover: "/assets/games/asteroid-dodger.svg",
    technologyTags: ["three.js", "react", "webgl"],
  },
  {
    id: "2",
    slug: "cosmic-memory",
    title: "Cosmic Memory",
    genre: "Puzzle",
    platform: "Web",
    status: "playable",
    description: "Test your memory with cosmic patterns. Match the glowing stars in the correct order.",
    cover: "/assets/games/cosmic-memory.svg",
    technologyTags: ["react", "canvas"],
  },
  {
    id: "3",
    slug: "star-trek-tycoon",
    title: "Star Trek Tycoon",
    genre: "Strategy",
    platform: "Windows",
    status: "in-development",
    description: "Build and manage your own star fleet. colonize new worlds and engage in diplomacy.",
    cover: "/assets/games/star-trek-tycoon.svg",
    technologyTags: ["three.js", "typescript"],
  },
  {
    id: "4",
    slug: "neon-racers",
    title: "Neon Racers",
    genre: "Racing",
    platform: "Web",
    status: "playable",
    description: "High-speed racing through neon-lit cosmic highways. Beat the ghost times!",
    cover: "/assets/games/neon-racers.svg",
    technologyTags: ["react-three-fiber", "webgl"],
  },
  {
    id: "5",
    slug: "orbital-miner",
    title: "Orbital Miner",
    genre: "Simulation",
    platform: "Linux",
    status: "in-development",
    description: "Mine asteroids in deep space. Manage resources and upgrade your ship.",
    cover: "/assets/games/orbital-miner.svg",
    technologyTags: ["react", "webgl"],
  },
  {
    id: "6",
    slug: "galaxy-shooter",
    title: "Galaxy Shooter",
    genre: "Shooter",
    platform: "Web",
    status: "completed",
    description: "Blast through waves of alien ships. Power-ups and boss battles included.",
    cover: "/assets/games/galaxy-shooter.svg",
    technologyTags: ["three.js", "react"],
  },
]

export interface TechTag {
  id: string
  label: string
  color: string
}

export const techTags: TechTag[] = [
  { id: "1", label: "Three.js", color: "#ff6b6b" },
  { id: "2", label: "React", color: "#4ecdc4" },
  { id: "3", label: "WebGL", color: "#ffe66d" },
  { id: "4", label: "TypeScript", color: "#4484c8" },
  { id: "5", label: "Canvas", color: "#a855f7" },
  { id: "6", label: "WebGPU", color: "#38bdf8" },
]