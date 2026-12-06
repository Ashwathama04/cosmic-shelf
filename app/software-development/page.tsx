"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"

export default function SoftwareDevelopmentPage() {
  const router = useRouter()
  const { toast } = useToast()

  const services = [
    {
      id: "1",
      title: "Business Websites",
      description: "Profatile, responsive websites that establish your online presence and drive business growth. Modern design with easy content management.",
    },
    {
      id: "2",
      title: "E-commerce Stores",
      description: "Full-featured online stores with product management, cart functionality, payment integration, and order tracking.",
    },
    {
      id: "3",
      title: "Portfolio Websites",
      description: "Showcase your work, skills, and projects with a stunning portfolio that reflects your personal brand and style.",
    },
    {
      id: "4",
      title: "Web Applications",
      description: "Custom web applications tailored to your business needs — from dashboards and tools to SaaS platforms and marketplaces.",
    },
    {
      id: "5",
      title: "Admin Dashboards",
      description: "Intuitive, data-rich dashboards for managing content, users, analytics, and business metrics with beautiful UIs.",
    },
    {
      id: "6",
      title: "Custom Software",
      description: "Bespoke software solutions built from the ground up to solve unique problems and streamline your operations.",
    },
    {
      id: "7",
      title: "Game Prototypes",
      description: "Quick, playable game concepts and prototypes to test mechanics, visualize ideas, and showcase creativity.",
    },
    {
      id: "8",
      title: "UI/UX Implementation",
      description: "Pixel-perfect design implementation with attention to accessibility, performance, and consistent design systems.",
    },
  ]

  const processSteps = [
    { number: 1, title: "Discovery", description: "Understanding your goals, audience, and requirements through detailed consultation." },
    { number: 2, title: "Design", description: "Creating wireframes, mockups, and prototypes that visualize the final product." },
    { number: 3, title: "Development", description: "Building the application with clean code, proper architecture, and best practices." },
    { number: 4, title: "Testing", description: "Rigorous testing across devices and browsers to ensure performance, accessibility, and reliability." },
    { number: 5, title: "Deployment", description: "Launching your product to production with monitoring and post-launch support." },
  ]

  const faqs = [
    {
      question: "How long does a typical project take?",
      answer: "Timeline varies by scope. A simple website takes 4-6 weeks, while custom web applications typically require 8-16 weeks. We'll provide a detailed estimate after the initial consultation.",
    },
    {
      question: "What technologies do you use?",
      answer: "I specialize in Next.js, React, TypeScript, Tailwind CSS, Three.js, and PostgreSQL. I also have experience with Node.js, Python, and various CMS platforms. The tech stack is chosen based on your project requirements.",
    },
    {
      question: "Do you offer ongoing maintenance?",
      answer: "Yes, I provide optional maintenance and support packages to keep your project updated, secure, and running smoothly after launch.",
    },
    {
      question: "Can you redesign an existing website?",
      answer: "Absolutely! I can help modernize and improve existing websites, whether it's a full redesign or targeted enhancements.",
    },
  ]

  return (
    <section className="py-16 lg:py-24" aria-labelledby="software-development-page">
      <div className="max-w-7xl mx-auto">

        <h2 id="software-development-page" className="text-4xl font-bold text-[var(--cosmic-foreground)] mb-12">
          Independent Software Development
        </h2>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service) => (
            <div
              key={service.id}
              className="group round-xl p-6 bg-[var(--cosmic-deep)] border border-[var(--cosmic-cyan)]/10 hover:border-[var(--cosmic-gold)]/30 transition-colors cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--cosmic-indigo)" }}>
                <svg className="w-6 h-6 text-[var(--cosmic-gold)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  <line x1="12" y1="2" x2="12.01" y2="2" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-[var(--cosmic-foreground)] mb-3 group-hover:text-[var(--cosmic-gold)] transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-[var(--cosmic-muted)] line-clamp-2">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Development Process */}
        <div className="mb-16" aria-labelledby="development-process">
          <h2 className="text-2xl font-bold text-[var(--cosmic-foreground)] mb-6">
            Development Process
          </h2>
          <div className="grid grid-cols-2 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="round-xl p-5 bg-[var(--cosmic-deep)] border border-[var(--cosmic-cyan)]/10"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--cosmic-indigo)" }}>
                  <span className="text-3xl font-bold text-[var(--cosmic-gold)]">{step.number}</span>
                </div>
                <h3 className="text-base font-medium text-[var(--cosmic-foreground)] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--cosmic-muted)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Projects */}
        <div className="mb-16" aria-labelledby="featured-projects">
          <h2 className="text-2xl font-bold text-[var(--cosmic-foreground)] mb-6">
            Featured Project Examples
          </h2>
          <div className="grid grid-cols-2 gap-6">
            {/* Project 1: Cosmic Shelf */}
            <div className="group round-xl p-5 bg-[var(--cosmic-deep)] border border-[var(--cosmic-cyan)]/10 hover:border-[var(--cosmic-gold)]/30 transition-colors cursor-pointer">
              <div className="aspect-square w-full rounded-xl mb-3 overflow-hidden" style={{ background: "var(--cosmic-indigo)" }}>
                <img
                  src="/assets/projects/cosmic-shelf-thumb.jpg"
                  alt="Cosmic Shelf project"
                  className="w-full h-40 object-cover transition-opacity duration-300"
                />
              </div>
              <h3 className="text-base font-medium text-[var(--cosmic-foreground)] group-hover:text-[var(--cosmic-gold)] transition-colors mb-2">
                Cosmic Shelf Website
              </h3>
              <p className="text-sm text-[var(--cosmic-muted)]">
                Multi-page immersive website with 3D solar system, bookstore, and game portfolio.
              </p>
              <div className="mt-3 pt-3 border-t border-[var(--cosmic-cyan)]/10">
                <span className="text-xs text-[var(--cosmic-muted)]">Next.js 15, Three.js, Tailwind CSS</span>
              </div>
            </div>

            {/* Project 2: Asteroid Dodger */}
            <div className="group round-xl p-5 bg-[var(--cosmic-deep)] border border-[var(--cosmic-cyan)]/10 hover:border-[var(--cosmic-gold)]/30 transition-colors cursor-pointer">
              <div className="aspect-square w-full rounded-xl mb-3 overflow-hidden" style={{ background: "var(--cosmic-indigo)" }}>
                <img
                  src="/assets/games/asteroid-dodger-thumb.jpg"
                  alt="Asteroid Dodger game"
                  className="w-full h-40 object-cover transition-opacity duration-300"
                />
              </div>
              <h3 className="text-base font-medium text-[var(--cosmic-foreground)] group-hover:text-[var(--cosmic-gold)] transition-colors mb-2">
                Asteroid Dodger
              </h3>
              <p className="text-sm text-[var(--cosmic-muted)]">
                Browser-based arcade game built with HTML5 Canvas.
              </p>
              <div className="mt-3 pt-3 border-t border-[var(--cosmic-cyan)]/10">
                <span className="text-xs text-[var(--cosmic-muted)]">HTML5 Canvas, JavaScript</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-8 border-t border-[var(--cosmic-cyan)]/10 text-center">
          <h3 className="text-2xl font-bold text-[var(--cosmic-foreground)] mb-4">
            Start a Project
          </h3>
          <p className="text-[var(--cosmic-muted)] mb-6 max-w-2xl mx-auto">
            Have an idea for a website, web application, or game prototype? I'd love to hear about it. Let's discuss how we can bring your vision to life.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              toast({
                title: "Message Received!",
                description: "I'll review your project inquiry and get back to you within 48 hours.",
              })
              e.currentTarget.reset()
            }}
            className="max-w-md mx-auto space-y-4"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[var(--cosmic-foreground)] mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                className="w-full px-4 py-3 rounded-xl bg-[var(--cosmic-indigo)]/20 border border-[var(--cosmic-cyan)]/30 focus:border-[var(--cosmic-gold)] focus:outline-none transition-colors"
                placeholder="Your name"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[var(--cosmic-foreground)] mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="w-full px-4 py-3 rounded-xl bg-[var(--cosmic-indigo)]/20 border border-[var(--cosmic-cyan)]/30 focus:border-[var(--cosmic-gold)] focus:outline-none transition-colors"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="project" className="block text-sm font-medium text-[var(--cosmic-foreground)] mb-2">
                Project Type
              </label>
              <select
                id="project"
                className="w-full px-4 py-3 rounded-xl bg-[var(--cosmic-indigo)]/20 border border-[var(--cosmic-cyan)]/30 focus:border-[var(--cosmic-gold)] focus:outline-none transition-colors"
                required
              >
                <option value="">Select project type</option>
                <option value="website">Business Website</option>
                <option value="ecommerce">E-commerce Store</option>
                <option value="web-app">Web Application</option>
                <option value="game">Game Prototype</option>
                <option value="portfolio">Portfolio Website</option>
                <option value="dashboard">Admin Dashboard</option>
                <option value="custom">Custom Software</option>
                <option value="ui-ux">UI/UX Implementation</option>
              </select>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-[var(--cosmic-foreground)] mb-2">
                Project Description
              </label>
              <textarea
                id="description"
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-[var(--cosmic-indigo)]/20 border border-[var(--cosmic-cyan)]/30 focus:border-[var(--cosmic-gold)] focus:outline-none transition-colors resize-none"
                placeholder="Tell me about your project..."
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-md bg-[var(--cosmic-gold)] text-[var(--cosmic-deep)] font-medium hover:bg-[var(--cosmic-amber)] transition-colars"
            >
              Send Inquiry
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}