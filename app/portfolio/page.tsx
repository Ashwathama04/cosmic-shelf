"use client"

import Link from "next/link"
import { useState, type ReactNode } from "react"
import {
  Code2,
  ExternalLink,
  Gamepad2,
  Github,
  Loader2,
  Mail,
  Monitor,
  Send,
  Sparkles,
} from "lucide-react"
import {
  useForm,
  type SubmitHandler,
} from "react-hook-form"

import { projects, skills } from "@/data/portfolio"
import { useToast } from "@/components/ui/use-toast"

type ContactFormValues = {
  fullName: string
  email: string
  message: string
}

type PortfolioProject = (typeof projects)[number]

type ProjectCategory = "web" | "software" | "game"

const EMAIL_ADDRESS = "harshprajapati20022005@gmail.com"

const inputClass =
  "w-full rounded-xl border border-[var(--cosmic-cyan)]/30 bg-[var(--cosmic-indigo)]/20 px-4 py-3 text-[var(--cosmic-foreground)] outline-none transition-colors placeholder:text-[var(--cosmic-muted)]/60 focus:border-[var(--cosmic-gold)] focus:ring-2 focus:ring-[var(--cosmic-gold)]/10"

function isValidExternalUrl(url: unknown): url is string {
  if (typeof url !== "string" || !url.trim()) {
    return false
  }

  return url.startsWith("https://") || url.startsWith("http://")
}

function getProjectDescription(project: PortfolioProject): string {
  if (
    "longDescription" in project &&
    typeof project.longDescription === "string" &&
    project.longDescription.trim()
  ) {
    return project.longDescription
  }

  if (
    "description" in project &&
    typeof project.description === "string" &&
    project.description.trim()
  ) {
    return project.description
  }

  return "More information about this project will be added soon."
}

function getProjectTechnologies(
  project: PortfolioProject,
): string[] {
  if (
    "technologies" in project &&
    Array.isArray(project.technologies)
  ) {
    return project.technologies.filter(
      (technology): technology is string =>
        typeof technology === "string",
    )
  }

  return []
}

function getProjectImage(project: PortfolioProject): string | null {
  if (
    "image" in project &&
    typeof project.image === "string" &&
    project.image.trim()
  ) {
    return project.image
  }

  return null
}

function getProjectGitHub(project: PortfolioProject): string | null {
  if (
    "github" in project &&
    isValidExternalUrl(project.github)
  ) {
    return project.github
  }

  return null
}

export default function PortfolioPage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      message: "",
    },
  })

  const onSubmit: SubmitHandler<ContactFormValues> = async (
    data,
  ) => {
    setIsSubmitting(true)
    setSubmitted(false)

    try {
      // This currently simulates a form submission.
      // Connect a server action or email API before production.
      await new Promise((resolve) => {
        window.setTimeout(resolve, 800)
      })

      console.info("Portfolio contact form:", data)

      toast({
        title: "Message Sent!",
        description:
          "Your message has been recorded. Harsh Prajapati will get back to you soon.",
      })

      reset()
      setSubmitted(true)
    } catch {
      toast({
        title: "Message could not be sent",
        description:
          "Please try again or contact Harsh by email.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main
      className="min-h-screen bg-[#050510] px-4 py-16 text-[var(--cosmic-foreground)] sm:px-6 lg:py-24"
      aria-labelledby="portfolio-page"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-14 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--cosmic-cyan)]">
            Developer • Creator • Builder
          </p>

          <h1
            id="portfolio-page"
            className="text-4xl font-bold text-[var(--cosmic-foreground)] sm:text-5xl lg:text-6xl"
          >
            Harsh Prajapati
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[var(--cosmic-muted)]">
            Independent developer building websites, software
            experiences and interactive game prototypes.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--cosmic-gold)] px-6 py-3 font-semibold text-[var(--cosmic-deep)] transition-colors hover:bg-[var(--cosmic-amber)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)]"
            >
              <Mail className="h-5 w-5" />
              Start a Conversation
            </Link>

            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--cosmic-cyan)]/30 px-6 py-3 font-semibold text-[var(--cosmic-cyan)] transition-colors hover:bg-[var(--cosmic-cyan)]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-cyan)]"
            >
              Email Directly
            </a>
          </div>
        </header>

        <section
          className="mb-16"
          aria-labelledby="skills-heading"
        >
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--cosmic-cyan)]">
                Capabilities
              </p>

              <h2
                id="skills-heading"
                className="text-2xl font-bold text-[var(--cosmic-foreground)] sm:text-3xl"
              >
                Skills &amp; Technologies
              </h2>
            </div>
          </div>

          {skills.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {skills.map((skill, index) => (
                <article
                  key={`${skill.name}-${index}`}
                  className="rounded-xl border border-[var(--cosmic-cyan)]/10 bg-[var(--cosmic-deep)]/60 p-4 transition duration-200 hover:-translate-y-1 hover:border-[var(--cosmic-gold)]/30"
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--cosmic-indigo)]/30 text-lg font-bold text-[var(--cosmic-gold)]"
                    aria-hidden="true"
                  >
                    {skill.name.charAt(0).toUpperCase()}
                  </span>

                  <h3 className="mt-3 text-sm font-medium text-[var(--cosmic-foreground)]">
                    {skill.name}
                  </h3>
                </article>
              ))}
            </div>
          ) : (
            <EmptySection message="Skills will be added soon." />
          )}
        </section>

        <ProjectSection
          id="web-projects"
          title="Web Projects"
          description="Websites and browser-based experiences."
          category="web"
          icon={<Monitor className="h-6 w-6" />}
        />

        <ProjectSection
          id="software-projects"
          title="Software Projects"
          description="Applications, tools and software experiments."
          category="software"
          icon={<Code2 className="h-6 w-6" />}
        />

        <ProjectSection
          id="game-projects"
          title="Game Projects"
          description="Interactive games and playable prototypes."
          category="game"
          icon={<Gamepad2 className="h-6 w-6" />}
        />

        <section
          className="mb-16"
          aria-labelledby="technologies-heading"
        >
          <h2
            id="technologies-heading"
            className="mb-6 text-2xl font-bold text-[var(--cosmic-foreground)]"
          >
            Technology Stack
          </h2>

          {skills.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {skills.map((skill, index) => (
                <div
                  key={`technology-${skill.name}-${index}`}
                  className="flex items-center gap-3 rounded-xl border border-[var(--cosmic-cyan)]/10 bg-[var(--cosmic-indigo)]/20 px-4 py-3 text-[var(--cosmic-foreground)]"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--cosmic-gold)]/10 font-bold text-[var(--cosmic-gold)]"
                    aria-hidden="true"
                  >
                    {skill.name.charAt(0).toUpperCase()}
                  </span>

                  <span className="min-w-0 truncate text-sm font-medium">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <EmptySection message="Technology information will be added soon." />
          )}
        </section>

        <section
          className="border-t border-[var(--cosmic-cyan)]/10 pt-14"
          aria-labelledby="contact-form-heading"
        >
          <div className="mx-auto max-w-2xl text-center">
            <Sparkles className="mx-auto h-8 w-8 text-[var(--cosmic-gold)]" />

            <h2
              id="contact-form-heading"
              className="mt-4 text-3xl font-bold text-[var(--cosmic-foreground)]"
            >
              Have a Project in Mind?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-[var(--cosmic-muted)]">
              Share your website, web application, software or game
              prototype idea. This demo form records the submission in
              the browser only.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mx-auto mt-8 max-w-xl space-y-5 rounded-2xl border border-[var(--cosmic-cyan)]/15 bg-[var(--cosmic-deep)]/50 p-6 sm:p-8"
            aria-label="Portfolio contact form"
            noValidate
          >
            <FormField
              id="fullName"
              label="Full Name"
              error={errors.fullName?.message}
            >
              <input
                {...register("fullName", {
                  required: "Full name is required.",
                  minLength: {
                    value: 2,
                    message:
                      "Name must contain at least 2 characters.",
                  },
                })}
                id="fullName"
                type="text"
                autoComplete="name"
                className={inputClass}
                placeholder="Your name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? "fullName-error" : undefined
                }
              />
            </FormField>

            <FormField
              id="email"
              label="Email Address"
              error={errors.email?.message}
            >
              <input
                {...register("email", {
                  required: "Email address is required.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address.",
                  },
                })}
                id="email"
                type="email"
                autoComplete="email"
                className={inputClass}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "email-error" : undefined
                }
              />
            </FormField>

            <FormField
              id="message"
              label="Project Message"
              error={errors.message?.message}
            >
              <textarea
                {...register("message", {
                  required: "A project message is required.",
                  minLength: {
                    value: 10,
                    message:
                      "Message must contain at least 10 characters.",
                  },
                  maxLength: {
                    value: 1000,
                    message:
                      "Message cannot exceed 1,000 characters.",
                  },
                })}
                id="message"
                rows={5}
                maxLength={1000}
                className={`${inputClass} resize-y`}
                placeholder="Tell me about your project..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "message-error" : undefined
                }
              />
            </FormField>

            {submitted && (
              <div
                className="rounded-xl border border-emerald-300/20 bg-emerald-400/10 p-4 text-sm text-emerald-200"
                role="status"
                aria-live="polite"
              >
                Your demo message was recorded successfully.
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--cosmic-gold)] px-5 py-3 font-semibold text-[var(--cosmic-deep)] transition-colors hover:bg-[var(--cosmic-amber)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Sending Message…
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  Send Message
                </>
              )}
            </button>

            <p className="text-center text-xs leading-5 text-[var(--cosmic-muted)]">
              For direct contact, email{" "}
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="text-[var(--cosmic-gold)] hover:text-[var(--cosmic-amber)]"
              >
                {EMAIL_ADDRESS}
              </a>
              .
            </p>
          </form>
        </section>
      </div>
    </main>
  )
}

function ProjectSection({
  id,
  title,
  description,
  category,
  icon,
}: {
  id: string
  title: string
  description: string
  category: ProjectCategory
  icon: ReactNode
}) {
  const matchingProjects = projects.filter(
    (project) => project.category === category,
  )

  return (
    <section
      className="mb-16"
      aria-labelledby={`${id}-heading`}
    >
      <div className="mb-7 flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--cosmic-gold)]/10 text-[var(--cosmic-gold)]">
          {icon}
        </span>

        <div>
          <h2
            id={`${id}-heading`}
            className="text-2xl font-bold text-[var(--cosmic-foreground)] sm:text-3xl"
          >
            {title}
          </h2>

          <p className="mt-1 text-sm text-[var(--cosmic-muted)]">
            {description}
          </p>
        </div>
      </div>

      {matchingProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {matchingProjects.map((project) => (
            <ProjectCard
              key={String(project.id)}
              project={project}
            />
          ))}
        </div>
      ) : (
        <EmptySection
          message={`No ${title.toLowerCase()} have been added yet.`}
        />
      )}
    </section>
  )
}

function ProjectCard({
  project,
}: {
  project: PortfolioProject
}) {
  const image = getProjectImage(project)
  const description = getProjectDescription(project)
  const technologies = getProjectTechnologies(project)
  const githubUrl = getProjectGitHub(project)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--cosmic-cyan)]/10 bg-[var(--cosmic-deep)]/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-[var(--cosmic-gold)]/30">
      <div className="relative mb-5 aspect-video overflow-hidden rounded-xl bg-[var(--cosmic-indigo)]">
        {image ? (
          <img
            src={image}
            alt={`${project.title} project preview`}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(109,213,237,0.15),transparent_65%)]">
            <Code2
              className="h-14 w-14 text-[var(--cosmic-cyan)]/50"
              aria-hidden="true"
            />
          </div>
        )}
      </div>

      <h3 className="text-lg font-semibold text-[var(--cosmic-foreground)] transition-colors group-hover:text-[var(--cosmic-gold)]">
        {project.title}
      </h3>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--cosmic-muted)]">
        {description}
      </p>

      {technologies.length > 0 && (
        <ul
          className="mt-4 flex flex-wrap gap-2"
          aria-label={`${project.title} technologies`}
        >
          {technologies.map((technology) => (
            <li
              key={technology}
              className="inline-flex items-center rounded-md bg-[var(--cosmic-indigo)]/25 px-2.5 py-1 text-xs font-medium text-[var(--cosmic-foreground)]"
            >
              {technology}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto grid grid-cols-1 gap-2 pt-6 sm:grid-cols-2">
        {githubUrl ? (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--cosmic-gold)] px-3 py-2.5 text-center text-sm font-semibold text-[var(--cosmic-deep)] transition-colors hover:bg-[var(--cosmic-amber)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)]"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github className="h-4 w-4" />
            GitHub
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        ) : (
          <span className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-white/5 px-3 py-2.5 text-sm font-medium text-[var(--cosmic-muted)] opacity-60">
            <Github className="h-4 w-4" />
            Link Pending
          </span>
        )}

        <Link
          href={`/contact?subject=${encodeURIComponent(
            `Project enquiry: ${project.title}`,
          )}`}
          className="inline-flex items-center justify-center rounded-lg border border-[var(--cosmic-gold)]/30 px-3 py-2.5 text-center text-sm font-semibold text-[var(--cosmic-gold)] transition-colors hover:bg-[var(--cosmic-gold)]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)]"
          aria-label={`Contact Harsh about ${project.title}`}
        >
          Contact
        </Link>
      </div>
    </article>
  )
}

function FormField({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-[var(--cosmic-foreground)]"
      >
        {label}
      </label>

      {children}

      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-sm text-[var(--cosmic-red)]"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  )
}

function EmptySection({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-[var(--cosmic-cyan)]/20 bg-[var(--cosmic-deep)]/30 px-6 py-10 text-center">
      <Sparkles className="mx-auto h-8 w-8 text-[var(--cosmic-muted)]" />

      <p className="mt-3 text-sm text-[var(--cosmic-muted)]">
        {message}
      </p>
    </div>
  )
}