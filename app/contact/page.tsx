"use client"

import Link from "next/link"
import { useState } from "react"
import { useForm } from "react-hook-form"
import {
  BookOpen,
  Check,
  Clipboard,
  Code2,
  Gamepad2,
  Handshake,
  HelpCircle,
  Loader2,
  Mail,
  MessageSquare,
  ShoppingBag,
  Sparkles,
} from "lucide-react"

import { useToast } from "@/components/ui/use-toast"

type QueryType =
  | "book-enquiry"
  | "order-support"
  | "astrology-recommendation"
  | "game-feedback"
  | "software-development"
  | "collaboration"
  | "general-question"

type BudgetRange =
  | ""
  | "under-50k"
  | "50k-1lakh"
  | "1lakh-5lakh"
  | "above-5lakh"

type PreferredMethod = "email" | "phone" | "contact-form"

type ContactFormValues = {
  fullName: string
  email: string
  phone: string
  queryType: QueryType
  subject: string
  message: string
  budgetRange: BudgetRange
  preferredMethod: PreferredMethod
  consent: boolean
  website: string
}

type QueryOption = {
  value: QueryType
  title: string
  description: string
  icon: typeof BookOpen
}

const EMAIL_ADDRESS = "harshprajapati20022005@gmail.com"
const MAX_MESSAGE_LENGTH = 1000

const queryOptions: QueryOption[] = [
  {
    value: "book-enquiry",
    title: "Book Enquiry",
    description: "Questions about books, novels or available formats.",
    icon: BookOpen,
  },
  {
    value: "order-support",
    title: "Order Support",
    description: "Help with a current or previous order.",
    icon: ShoppingBag,
  },
  {
    value: "astrology-recommendation",
    title: "Astrology Recommendation",
    description: "Get help choosing an astrology book.",
    icon: Sparkles,
  },
  {
    value: "game-feedback",
    title: "Game Feedback",
    description: "Share feedback about games created by the admin.",
    icon: Gamepad2,
  },
  {
    value: "software-development",
    title: "Software Development",
    description: "Discuss a website, application or software project.",
    icon: Code2,
  },
  {
    value: "collaboration",
    title: "Collaboration",
    description: "Propose a creative or technical collaboration.",
    icon: Handshake,
  },
  {
    value: "general-question",
    title: "General Question",
    description: "Send any other question or message.",
    icon: HelpCircle,
  },
]

const inputClass =
  "w-full rounded-xl border border-[var(--cosmic-cyan)]/30 bg-[var(--cosmic-indigo)]/20 px-4 py-3 text-[var(--cosmic-foreground)] outline-none transition-colors placeholder:text-[var(--cosmic-muted)]/60 focus:border-[var(--cosmic-gold)] focus:ring-2 focus:ring-[var(--cosmic-gold)]/10"

export default function ContactPage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      queryType: "book-enquiry",
      subject: "",
      message: "",
      budgetRange: "",
      preferredMethod: "email",
      consent: false,
      website: "",
    },
  })

  const selectedQuery = watch("queryType")
  const message = watch("message") ?? ""
  const preferredMethod = watch("preferredMethod")

  async function onSubmit(data: ContactFormValues) {
    // Honeypot field: bots may fill this hidden field.
    if (data.website.trim()) {
      return
    }

    setIsSubmitting(true)
    setSubmitted(false)

    try {
      // Demo submission delay. Replace this with a server action or API.
      await new Promise((resolve) => window.setTimeout(resolve, 900))

      console.info("Demo contact submission:", {
        ...data,
        website: undefined,
      })

      toast({
        title: "Message Sent!",
        description:
          "Your query has been recorded. Harsh Prajapati will get back to you soon.",
      })

      setSubmitted(true)

      reset({
        fullName: "",
        email: "",
        phone: "",
        queryType: "book-enquiry",
        subject: "",
        message: "",
        budgetRange: "",
        preferredMethod: "email",
        consent: false,
        website: "",
      })
    } catch {
      toast({
        title: "Message could not be sent",
        description: "Please try again or use the direct email link.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  async function copyEmailAddress() {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)

      toast({
        title: "Copied!",
        description: "Email address copied to your clipboard.",
      })
    } catch {
      toast({
        title: "Copy failed",
        description: `Please copy the address manually: ${EMAIL_ADDRESS}`,
        variant: "destructive",
      })
    }
  }

  return (
    <main className="min-h-screen bg-[#050510] px-4 py-16 text-[var(--cosmic-foreground)] sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[var(--cosmic-cyan)]">
            Open a communication channel
          </p>

          <h1
            id="contact-page"
            className="text-4xl font-bold text-[var(--cosmic-foreground)] sm:text-5xl"
          >
            Contact &amp; Query
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[var(--cosmic-muted)]">
            Ask about books, orders, games, collaboration or a software
            development project.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="space-y-6 lg:self-start">
            <section className="rounded-2xl border border-[var(--cosmic-cyan)]/15 bg-[var(--cosmic-deep)]/50 p-6">
              <h2 className="text-xl font-bold text-[var(--cosmic-gold)]">
                Contact
              </h2>

              <p className="mt-4 font-medium text-[var(--cosmic-foreground)]">
                Harsh Prajapati
              </p>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="mt-2 block break-all text-sm text-[var(--cosmic-muted)] transition-colors hover:text-[var(--cosmic-gold)]"
              >
                {EMAIL_ADDRESS}
              </a>

              <p className="mt-4 text-sm leading-6 text-[var(--cosmic-muted)]">
                You can provide your phone number in the form if you prefer a
                callback.
              </p>

              <button
                type="button"
                onClick={copyEmailAddress}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--cosmic-gold)]/30 px-4 py-3 text-sm font-semibold text-[var(--cosmic-gold)] transition-colors hover:bg-[var(--cosmic-gold)]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)]"
              >
                <Clipboard className="h-4 w-4" />
                Copy Email Address
              </button>
            </section>

            <nav
              className="rounded-2xl border border-[var(--cosmic-cyan)]/15 bg-[var(--cosmic-deep)]/50 p-6"
              aria-label="Contact page quick links"
            >
              <h2 className="text-xl font-bold text-[var(--cosmic-gold)]">
                Quick Links
              </h2>

              <ul className="mt-4 space-y-3 text-[var(--cosmic-muted)]">
                <li>
                  <Link
                    href="/"
                    className="transition-colors hover:text-[var(--cosmic-gold)]"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop"
                    className="transition-colors hover:text-[var(--cosmic-gold)]"
                  >
                    Book Shop
                  </Link>
                </li>
                <li>
                  <Link
                    href="/portfolio"
                    className="transition-colors hover:text-[var(--cosmic-gold)]"
                  >
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link
                    href="/games"
                    className="transition-colors hover:text-[var(--cosmic-gold)]"
                  >
                    Games
                  </Link>
                </li>
                <li>
                  <Link
                    href="/software-development"
                    className="transition-colors hover:text-[var(--cosmic-gold)]"
                  >
                    Software Development
                  </Link>
                </li>
              </ul>
            </nav>

            <section className="rounded-2xl border border-[var(--cosmic-cyan)]/15 bg-[var(--cosmic-deep)]/50 p-6">
              <h2 className="text-xl font-bold text-[var(--cosmic-gold)]">
                Social Profiles
              </h2>

              <p className="mt-3 text-sm leading-6 text-[var(--cosmic-muted)]">
                Social profile links will be added when the final URLs are
                available.
              </p>

              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  disabled
                  className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full bg-[var(--cosmic-indigo)]/20 text-[var(--cosmic-muted)] opacity-60"
                  aria-label="Twitter profile coming soon"
                  title="Twitter profile coming soon"
                >
                  X
                </button>

                <button
                  type="button"
                  disabled
                  className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full bg-[var(--cosmic-indigo)]/20 text-xs font-bold text-[var(--cosmic-muted)] opacity-60"
                  aria-label="LinkedIn profile coming soon"
                  title="LinkedIn profile coming soon"
                >
                  in
                </button>

                <button
                  type="button"
                  disabled
                  className="flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full bg-[var(--cosmic-indigo)]/20 text-[var(--cosmic-muted)] opacity-60"
                  aria-label="GitHub profile coming soon"
                  title="GitHub profile coming soon"
                >
                  GH
                </button>
              </div>
            </section>
          </aside>

          <div>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-8"
              aria-label="Contact query form"
              noValidate
            >
              <input
                {...register("website")}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <section
                className="rounded-2xl border border-[var(--cosmic-cyan)]/20 bg-[var(--cosmic-deep)]/40 p-5 sm:p-7"
                aria-labelledby="query-type-heading"
              >
                <h2
                  id="query-type-heading"
                  className="text-lg font-bold text-[var(--cosmic-foreground)]"
                >
                  What can I help you with?
                </h2>

                <input
                  {...register("queryType", {
                    required: "Please select a query type.",
                  })}
                  type="hidden"
                />

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {queryOptions.map((option) => {
                    const Icon = option.icon
                    const selected = selectedQuery === option.value

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setValue("queryType", option.value, {
                            shouldDirty: true,
                            shouldValidate: true,
                          })
                          setSubmitted(false)
                        }}
                        aria-pressed={selected}
                        className={`rounded-xl border p-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)] ${
                          selected
                            ? "border-[var(--cosmic-gold)] bg-[var(--cosmic-gold)]/10"
                            : "border-[var(--cosmic-cyan)]/20 bg-[var(--cosmic-indigo)]/10 hover:border-[var(--cosmic-cyan)]/50"
                        }`}
                      >
                        <span className="flex items-start gap-3">
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                              selected
                                ? "bg-[var(--cosmic-gold)] text-[var(--cosmic-deep)]"
                                : "bg-[var(--cosmic-cyan)]/10 text-[var(--cosmic-cyan)]"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>

                          <span>
                            <span className="block font-semibold text-[var(--cosmic-foreground)]">
                              {option.title}
                            </span>
                            <span className="mt-1 block text-sm leading-5 text-[var(--cosmic-muted)]">
                              {option.description}
                            </span>
                          </span>
                        </span>
                      </button>
                    )
                  })}
                </div>

                {errors.queryType && (
                  <p className="mt-3 text-sm text-[var(--cosmic-red)]" role="alert">
                    {errors.queryType.message}
                  </p>
                )}
              </section>

              <section
                className="rounded-2xl border border-[var(--cosmic-cyan)]/20 bg-[var(--cosmic-deep)]/40 p-5 sm:p-7"
                aria-labelledby="query-details-heading"
              >
                <h2
                  id="query-details-heading"
                  className="mb-6 text-lg font-bold text-[var(--cosmic-foreground)]"
                >
                  Your Details
                </h2>

                <div className="grid gap-6 sm:grid-cols-2">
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
                          message: "Name must contain at least 2 characters.",
                        },
                      })}
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      className={inputClass}
                      aria-invalid={Boolean(errors.fullName)}
                    />
                  </FormField>

                  <FormField
                    id="email"
                    label="Email"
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
                      placeholder="you@example.com"
                      className={inputClass}
                      aria-invalid={Boolean(errors.email)}
                    />
                  </FormField>

                  <FormField
                    id="phone"
                    label="Phone Number"
                    optional
                    error={errors.phone?.message}
                  >
                    <input
                      {...register("phone", {
                        pattern: {
                          value: /^[+\d][\d\s()-]{7,18}$/,
                          message: "Enter a valid phone number.",
                        },
                      })}
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      className={inputClass}
                      aria-invalid={Boolean(errors.phone)}
                    />
                  </FormField>

                  <FormField
                    id="preferredMethod"
                    label="Preferred Contact Method"
                    error={errors.preferredMethod?.message}
                  >
                    <select
                      {...register("preferredMethod", {
                        required: "Select a preferred contact method.",
                      })}
                      id="preferredMethod"
                      className={inputClass}
                      aria-invalid={Boolean(errors.preferredMethod)}
                    >
                      <option value="email">Email</option>
                      <option value="phone">Phone</option>
                      <option value="contact-form">Contact-form reply</option>
                    </select>
                  </FormField>

                  <div className="sm:col-span-2">
                    <FormField
                      id="subject"
                      label="Subject"
                      error={errors.subject?.message}
                    >
                      <input
                        {...register("subject", {
                          required: "Subject is required.",
                          minLength: {
                            value: 3,
                            message:
                              "Subject must contain at least 3 characters.",
                          },
                        })}
                        id="subject"
                        type="text"
                        placeholder="Brief subject for your query"
                        className={inputClass}
                        aria-invalid={Boolean(errors.subject)}
                      />
                    </FormField>
                  </div>

                  {selectedQuery === "software-development" && (
                    <div className="sm:col-span-2">
                      <FormField
                        id="budgetRange"
                        label="Project Budget Range"
                        optional
                        error={errors.budgetRange?.message}
                      >
                        <select
                          {...register("budgetRange")}
                          id="budgetRange"
                          className={inputClass}
                        >
                          <option value="">Not decided</option>
                          <option value="under-50k">Under ₹50,000</option>
                          <option value="50k-1lakh">
                            ₹50,000–₹1,00,000
                          </option>
                          <option value="1lakh-5lakh">
                            ₹1,00,000–₹5,00,000
                          </option>
                          <option value="above-5lakh">
                            Above ₹5,00,000
                          </option>
                        </select>
                      </FormField>
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <FormField
                      id="message"
                      label="Message"
                      error={errors.message?.message}
                    >
                      <textarea
                        {...register("message", {
                          required: "Message is required.",
                          minLength: {
                            value: 10,
                            message:
                              "Message must contain at least 10 characters.",
                          },
                          maxLength: {
                            value: MAX_MESSAGE_LENGTH,
                            message: `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`,
                          },
                        })}
                        id="message"
                        rows={6}
                        maxLength={MAX_MESSAGE_LENGTH}
                        placeholder="Tell me about your query..."
                        className={`${inputClass} resize-y`}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby="message-counter"
                      />

                      <p
                        id="message-counter"
                        className="mt-2 text-right text-xs text-[var(--cosmic-muted)]"
                      >
                        {message.length}/{MAX_MESSAGE_LENGTH}
                      </p>
                    </FormField>
                  </div>
                </div>

                {preferredMethod === "phone" && (
                  <p className="mt-5 rounded-xl border border-[var(--cosmic-cyan)]/15 bg-[var(--cosmic-cyan)]/5 p-4 text-sm text-[var(--cosmic-muted)]">
                    Please provide a valid phone number if you prefer to be
                    contacted by phone.
                  </p>
                )}

                <div className="mt-6">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      {...register("consent", {
                        required:
                          "You must accept the terms before submitting.",
                      })}
                      id="consent"
                      type="checkbox"
                      className="mt-1 h-4 w-4 rounded border-[var(--cosmic-cyan)] text-[var(--cosmic-gold)] focus:ring-[var(--cosmic-gold)]"
                    />

                    <span className="text-sm leading-6 text-[var(--cosmic-foreground)]">
                      I agree to the{" "}
                      <Link
                        href="/terms"
                        className="font-medium text-[var(--cosmic-gold)] hover:text-[var(--cosmic-amber)]"
                      >
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy"
                        className="font-medium text-[var(--cosmic-gold)] hover:text-[var(--cosmic-amber)]"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>

                  {errors.consent && (
                    <p
                      className="mt-2 text-sm text-[var(--cosmic-red)]"
                      role="alert"
                    >
                      {errors.consent.message}
                    </p>
                  )}
                </div>

                {submitted && (
                  <div
                    className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-300/20 bg-emerald-400/10 p-4 text-sm text-emerald-200"
                    role="status"
                    aria-live="polite"
                  >
                    <Check className="mt-0.5 h-5 w-5 shrink-0" />
                    <span>
                      Your demo query was submitted successfully. Connect a
                      server-side email service before launching the website.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--cosmic-gold)] px-6 py-3 font-semibold text-[var(--cosmic-deep)] transition-colors hover:bg-[var(--cosmic-amber)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cosmic-gold)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending Query…
                    </>
                  ) : (
                    <>
                      <MessageSquare className="h-5 w-5" />
                      Send Query
                    </>
                  )}
                </button>
              </section>
            </form>

            <section className="mt-8 rounded-2xl border border-[var(--cosmic-cyan)]/15 bg-[var(--cosmic-deep)]/30 p-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[var(--cosmic-gold)]" />

                <div>
                  <h2 className="font-semibold text-[var(--cosmic-foreground)]">
                    Prefer direct email?
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-[var(--cosmic-muted)]">
                    This form currently demonstrates the front-end experience.
                    Use the direct email link until a server-side email service
                    is connected.
                  </p>

                  <a
                    href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
                      "Cosmic Shelf Inquiry",
                    )}`}
                    className="mt-3 inline-block break-all font-medium text-[var(--cosmic-gold)] transition-colors hover:text-[var(--cosmic-amber)]"
                  >
                    {EMAIL_ADDRESS}
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}

function FormField({
  id,
  label,
  optional = false,
  error,
  children,
}: {
  id: string
  label: string
  optional?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-[var(--cosmic-foreground)]"
      >
        {label}
        {optional && (
          <span className="ml-1 font-normal text-[var(--cosmic-muted)]">
            (optional)
          </span>
        )}
      </label>

      {children}

      {error && (
        <p className="mt-1.5 text-sm text-[var(--cosmic-red)]" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}