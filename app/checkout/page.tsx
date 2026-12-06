"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useState } from "react"
import { useForm } from "react-hook-form"
import {
  CheckCircle2,
  CreditCard,
  Landmark,
  Loader2,
  PackageCheck,
  Smartphone,
  Truck,
} from "lucide-react"

import { books } from "@/data/books"
import { useToast } from "@/components/ui/use-toast"

type DeliveryMethod = "standard" | "express"
type PaymentOption = "card" | "upi" | "net-banking"

type CheckoutValues = {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  postalCode: string
  deliveryMethod: DeliveryMethod
  paymentOption: PaymentOption
  consent: boolean
  website: string
  cardNumber: string
  cardExpiry: string
  cardCvv: string
  upiId: string
}

type StoredCartItem = {
  id?: string
  bookId?: string
  slug?: string
  title?: string
  author?: string
  price?: string | number
  cover?: string
  format?: string
  quantity?: number
}

type CheckoutItem = {
  id: string
  slug: string
  title: string
  author: string
  price: number
  cover: string
  format: string
  quantity: number
}

function parsePrice(price: string | number | undefined): number {
  if (typeof price === "number") {
    return price
  }

  if (!price) {
    return 0
  }

  const parsedPrice = Number.parseFloat(
    String(price).replace(/[₹,\s]/g, ""),
  )

  return Number.isNaN(parsedPrice) ? 0 : parsedPrice
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price)
}

function getBookCover(book: (typeof books)[number]): string {
  if (
    "cover" in book &&
    typeof book.cover === "string" &&
    book.cover.trim()
  ) {
    return book.cover
  }

  return `/assets/covers/${book.slug}.svg`
}

function readStoredCart(): StoredCartItem[] {
  if (typeof window === "undefined") {
    return []
  }

  try {
    const storedCart =
      window.localStorage.getItem("cosmic-shelf-cart") ??
      window.localStorage.getItem("cosmic-cart")

    if (!storedCart) {
      return []
    }

    const parsedCart: unknown = JSON.parse(storedCart)

    return Array.isArray(parsedCart)
      ? (parsedCart as StoredCartItem[])
      : []
  } catch {
    return []
  }
}

function normaliseCartItem(item: StoredCartItem): CheckoutItem | null {
  const itemId = String(item.id ?? item.bookId ?? "")
  const itemSlug = item.slug ?? ""

  const matchingBook = books.find(
    (book) =>
      String(book.id) === itemId ||
      (itemSlug && book.slug === itemSlug),
  )

  if (!matchingBook && !item.title) {
    return null
  }

  const quantity = Math.max(1, Number(item.quantity) || 1)

  if (matchingBook) {
    return {
      id: String(matchingBook.id),
      slug: matchingBook.slug,
      title: matchingBook.title,
      author: matchingBook.author,
      price: parsePrice(item.price ?? matchingBook.price),
      cover: item.cover || getBookCover(matchingBook),
      format: item.format || String(matchingBook.format || "paperback"),
      quantity,
    }
  }

  return {
    id: itemId || itemSlug,
    slug: itemSlug,
    title: item.title ?? "Book",
    author: item.author ?? "Unknown author",
    price: parsePrice(item.price),
    cover: item.cover ?? "",
    format: item.format ?? "paperback",
    quantity,
  }
}

export default function CheckoutPage() {
  const router = useRouter()
  const { toast } = useToast()

  const [items, setItems] = useState<CheckoutItem[]>([])
  const [cartLoaded, setCartLoaded] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutValues>({
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      postalCode: "",
      deliveryMethod: "standard",
      paymentOption: "card",
      consent: false,
      website: "",
      cardNumber: "",
      cardExpiry: "",
      cardCvv: "",
      upiId: "",
    },
  })

  const selectedDelivery = watch("deliveryMethod")
  const selectedPayment = watch("paymentOption")

  useEffect(() => {
    const storedItems = readStoredCart()
      .map(normaliseCartItem)
      .filter((item): item is CheckoutItem => item !== null)

    setItems(storedItems)
    setCartLoaded(true)
  }, [])

  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      ),
    [items],
  )

  const deliveryFee = selectedDelivery === "express" ? 100 : 50
  const total = subtotal + deliveryFee

  async function onSubmit(data: CheckoutValues) {
    if (data.website.trim()) {
      return
    }

    if (items.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add at least one book before checking out.",
        variant: "destructive",
      })
      return
    }

    if (data.paymentOption === "card") {
      const cleanCardNumber = data.cardNumber.replace(/\s/g, "")

      if (!/^\d{16}$/.test(cleanCardNumber)) {
        toast({
          title: "Invalid card number",
          description:
            "For this demo, enter a 16-digit test card number.",
          variant: "destructive",
        })
        return
      }

      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(data.cardExpiry)) {
        toast({
          title: "Invalid expiry date",
          description: "Enter the expiry date in MM/YY format.",
          variant: "destructive",
        })
        return
      }

      if (!/^\d{3,4}$/.test(data.cardCvv)) {
        toast({
          title: "Invalid CVV",
          description: "Enter a valid 3 or 4-digit demo CVV.",
          variant: "destructive",
        })
        return
      }
    }

    if (
      data.paymentOption === "upi" &&
      !/^[\w.-]+@[\w.-]+$/.test(data.upiId)
    ) {
      toast({
        title: "Invalid UPI ID",
        description: "Enter a UPI ID such as name@bank.",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 1200))

      const orderId = `ORD-${Math.floor(
        100000 + Math.random() * 900000,
      )}`

      const demoOrder = {
        orderId,
        customer: {
          fullName: data.fullName,
          email: data.email,
          phone: data.phone,
          address: data.address,
          city: data.city,
          state: data.state,
          postalCode: data.postalCode,
        },
        items,
        deliveryMethod: data.deliveryMethod,
        paymentOption: data.paymentOption,
        subtotal,
        deliveryFee,
        total,
        createdAt: new Date().toISOString(),
        status: "Demo order",
      }

      window.localStorage.setItem(
        "cosmic-shelf-last-order",
        JSON.stringify(demoOrder),
      )

      window.localStorage.removeItem("cosmic-shelf-cart")
      window.localStorage.removeItem("cosmic-cart")

      toast({
        title: "Demo order placed",
        description: `Order ID: ${orderId}`,
      })

      router.push(`/checkout/success?order=${orderId}`)
    } catch {
      toast({
        title: "Order could not be created",
        description: "Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (!cartLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050510] text-slate-100">
        <div
          className="flex items-center gap-3 text-slate-300"
          role="status"
        >
          <Loader2 className="h-5 w-5 animate-spin text-cyan-300" />
          Loading checkout…
        </div>
      </main>
    )
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050510] px-4 text-slate-100">
        <section className="max-w-lg text-center">
          <PackageCheck className="mx-auto h-14 w-14 text-slate-600" />

          <h1 className="mt-5 text-3xl font-bold text-white">
            Your cart is empty
          </h1>

          <p className="mt-3 text-slate-400">
            Add books to your cart before proceeding to checkout.
          </p>

          <Link
            href="/shop"
            className="mt-7 inline-flex rounded-xl bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
          >
            Explore Books
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#050510] px-4 py-16 text-slate-100 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Secure demo checkout
          </p>

          <h1 className="text-3xl font-bold text-white sm:text-5xl">
            Checkout
          </h1>

          <p className="mt-3 max-w-2xl text-slate-400">
            Complete your delivery details and choose a demo payment
            option. No real payment will be processed.
          </p>
        </header>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]"
          noValidate
        >
          <div className="space-y-8">
            <section
              className="rounded-2xl border border-cyan-300/10 bg-slate-950/65 p-5 sm:p-7"
              aria-labelledby="contact-heading"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-300 font-bold text-slate-950">
                  1
                </span>

                <h2
                  id="contact-heading"
                  className="text-xl font-bold text-white"
                >
                  Contact and Shipping
                </h2>
              </div>

              <input
                {...register("website")}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                  id="fullName"
                  label="Full Name"
                  error={errors.fullName?.message}
                >
                  <input
                    {...register("fullName", {
                      required: "Full name is required",
                      minLength: {
                        value: 2,
                        message:
                          "Name must contain at least 2 characters",
                      },
                    })}
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Harsh Prajapati"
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
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="harsh@example.com"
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
                        value: /^[+\d][\d\s-]{7,14}$/,
                        message: "Enter a valid phone number",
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
                  id="postalCode"
                  label="Postal Code"
                  error={errors.postalCode?.message}
                >
                  <input
                    {...register("postalCode", {
                      required: "Postal code is required",
                      pattern: {
                        value: /^\d{6}$/,
                        message:
                          "Enter a valid 6-digit Indian postal code",
                      },
                    })}
                    id="postalCode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={6}
                    placeholder="560001"
                    className={inputClass}
                    aria-invalid={Boolean(errors.postalCode)}
                  />
                </FormField>

                <div className="sm:col-span-2">
                  <FormField
                    id="address"
                    label="Shipping Address"
                    error={errors.address?.message}
                  >
                    <input
                      {...register("address", {
                        required: "Shipping address is required",
                        minLength: {
                          value: 5,
                          message:
                            "Address must contain at least 5 characters",
                        },
                      })}
                      id="address"
                      type="text"
                      autoComplete="street-address"
                      placeholder="123 Cosmic Lane"
                      className={inputClass}
                      aria-invalid={Boolean(errors.address)}
                    />
                  </FormField>
                </div>

                <FormField
                  id="city"
                  label="City"
                  error={errors.city?.message}
                >
                  <input
                    {...register("city", {
                      required: "City is required",
                      minLength: {
                        value: 2,
                        message: "Enter a valid city",
                      },
                    })}
                    id="city"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Bengaluru"
                    className={inputClass}
                    aria-invalid={Boolean(errors.city)}
                  />
                </FormField>

                <FormField
                  id="state"
                  label="State"
                  error={errors.state?.message}
                >
                  <input
                    {...register("state", {
                      required: "State is required",
                      minLength: {
                        value: 2,
                        message: "Enter a valid state",
                      },
                    })}
                    id="state"
                    type="text"
                    autoComplete="address-level1"
                    placeholder="Karnataka"
                    className={inputClass}
                    aria-invalid={Boolean(errors.state)}
                  />
                </FormField>
              </div>
            </section>

            <section
              className="rounded-2xl border border-cyan-300/10 bg-slate-950/65 p-5 sm:p-7"
              aria-labelledby="delivery-heading"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-300 font-bold text-slate-950">
                  2
                </span>

                <h2
                  id="delivery-heading"
                  className="text-xl font-bold text-white"
                >
                  Delivery Method
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <SelectionCard
                  selected={selectedDelivery === "standard"}
                  title="Standard Delivery"
                  description="Delivery in 5–7 business days"
                  price={formatPrice(50)}
                  icon={<Truck className="h-5 w-5" />}
                >
                  <input
                    {...register("deliveryMethod")}
                    type="radio"
                    value="standard"
                    className="sr-only"
                  />
                </SelectionCard>

                <SelectionCard
                  selected={selectedDelivery === "express"}
                  title="Express Delivery"
                  description="Delivery in 2–3 business days"
                  price={formatPrice(100)}
                  icon={<PackageCheck className="h-5 w-5" />}
                >
                  <input
                    {...register("deliveryMethod")}
                    type="radio"
                    value="express"
                    className="sr-only"
                  />
                </SelectionCard>
              </div>
            </section>

            <section
              className="rounded-2xl border border-cyan-300/10 bg-slate-950/65 p-5 sm:p-7"
              aria-labelledby="payment-heading"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-300 font-bold text-slate-950">
                  3
                </span>

                <h2
                  id="payment-heading"
                  className="text-xl font-bold text-white"
                >
                  Demo Payment Method
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <PaymentCard
                  title="Card"
                  selected={selectedPayment === "card"}
                  onClick={() =>
                    setValue("paymentOption", "card", {
                      shouldValidate: true,
                    })
                  }
                  icon={<CreditCard className="h-5 w-5" />}
                />

                <PaymentCard
                  title="UPI"
                  selected={selectedPayment === "upi"}
                  onClick={() =>
                    setValue("paymentOption", "upi", {
                      shouldValidate: true,
                    })
                  }
                  icon={<Smartphone className="h-5 w-5" />}
                />

                <PaymentCard
                  title="Net Banking"
                  selected={selectedPayment === "net-banking"}
                  onClick={() =>
                    setValue("paymentOption", "net-banking", {
                      shouldValidate: true,
                    })
                  }
                  icon={<Landmark className="h-5 w-5" />}
                />
              </div>

              <input
                {...register("paymentOption")}
                type="hidden"
              />

              {selectedPayment === "card" && (
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <FormField
                      id="cardNumber"
                      label="Demo Card Number"
                      error={errors.cardNumber?.message}
                    >
                      <input
                        {...register("cardNumber")}
                        id="cardNumber"
                        type="text"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        maxLength={19}
                        placeholder="4242 4242 4242 4242"
                        className={inputClass}
                        onChange={(event) => {
                          const digits = event.target.value
                            .replace(/\D/g, "")
                            .slice(0, 16)

                          const formattedValue =
                            digits.match(/.{1,4}/g)?.join(" ") ?? ""

                          setValue("cardNumber", formattedValue, {
                            shouldDirty: true,
                          })
                        }}
                      />
                    </FormField>
                  </div>

                  <FormField
                    id="cardExpiry"
                    label="Expiry Date"
                    error={errors.cardExpiry?.message}
                  >
                    <input
                      {...register("cardExpiry")}
                      id="cardExpiry"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      maxLength={5}
                      placeholder="12/28"
                      className={inputClass}
                    />
                  </FormField>

                  <FormField
                    id="cardCvv"
                    label="CVV"
                    error={errors.cardCvv?.message}
                  >
                    <input
                      {...register("cardCvv")}
                      id="cardCvv"
                      type="password"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      maxLength={4}
                      placeholder="123"
                      className={inputClass}
                    />
                  </FormField>
                </div>
              )}

              {selectedPayment === "upi" && (
                <div className="mt-6">
                  <FormField
                    id="upiId"
                    label="Demo UPI ID"
                    error={errors.upiId?.message}
                  >
                    <input
                      {...register("upiId")}
                      id="upiId"
                      type="text"
                      placeholder="name@bank"
                      className={inputClass}
                    />
                  </FormField>
                </div>
              )}

              {selectedPayment === "net-banking" && (
                <div className="mt-6 rounded-xl border border-cyan-300/10 bg-cyan-300/5 p-4 text-sm leading-6 text-slate-300">
                  This is a demo selection. A bank-selection screen and
                  payment gateway must be connected before launch.
                </div>
              )}

              <div className="mt-6 rounded-xl border border-amber-300/20 bg-amber-300/5 p-4 text-sm leading-6 text-amber-100">
                <strong>Important:</strong> No real payment is processed
                or stored. Connect a secure payment gateway such as
                Razorpay, Stripe or Cashfree before accepting orders.
              </div>

              <label className="mt-6 flex cursor-pointer items-start gap-3">
                <input
                  {...register("consent", {
                    required:
                      "You must accept the terms before placing the order",
                  })}
                  id="consent"
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-cyan-300 text-amber-300 focus:ring-amber-300"
                />

                <span className="text-sm leading-6 text-slate-300">
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="font-medium text-amber-300 hover:text-amber-200"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-amber-300 hover:text-amber-200"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>

              {errors.consent && (
                <p className="mt-2 text-sm text-red-400" role="alert">
                  {errors.consent.message}
                </p>
              )}
            </section>
          </div>

          <aside className="self-start lg:sticky lg:top-6">
            <section
              className="rounded-2xl border border-cyan-300/15 bg-slate-950/80 p-5 sm:p-6"
              aria-labelledby="order-summary-heading"
            >
              <h2
                id="order-summary-heading"
                className="text-xl font-bold text-white"
              >
                Order Summary
              </h2>

              <div className="mt-6 max-h-80 space-y-5 overflow-y-auto pr-1">
                {items.map((item) => (
                  <article
                    key={`${item.id}-${item.format}`}
                    className="flex gap-3"
                  >
                    <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-indigo-950/40">
                      {item.cover ? (
                        <img
                          src={item.cover}
                          alt={`Cover of ${item.title}`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs text-slate-500">
                          Book
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-sm font-medium text-white">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs capitalize text-slate-500">
                        {item.format} · Quantity {item.quantity}
                      </p>

                      <p className="mt-2 text-sm font-semibold text-amber-300">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Subtotal</dt>
                  <dd className="font-medium text-white">
                    {formatPrice(subtotal)}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Delivery</dt>
                  <dd className="font-medium text-white">
                    {formatPrice(deliveryFee)}
                  </dd>
                </div>

                <div className="flex justify-between gap-4 border-t border-white/10 pt-4">
                  <dt className="text-base font-semibold text-white">
                    Total
                  </dt>
                  <dd className="text-xl font-bold text-amber-300">
                    {formatPrice(total)}
                  </dd>
                </div>
              </dl>

              <button
                type="submit"
                disabled={loading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Creating Demo Order…
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    Place Demo Order
                  </>
                )}
              </button>

              <Link
                href="/cart"
                className="mt-3 block w-full rounded-xl border border-cyan-300/20 px-5 py-3 text-center font-semibold text-cyan-200 transition hover:bg-cyan-300/10"
              >
                Return to Cart
              </Link>
            </section>
          </aside>
        </form>
      </div>
    </main>
  )
}

const inputClass =
  "w-full rounded-xl border border-cyan-300/20 bg-indigo-950/25 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/10"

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
        className="mb-2 block text-sm font-medium text-slate-200"
      >
        {label}
        {optional && (
          <span className="ml-1 font-normal text-slate-500">
            (optional)
          </span>
        )}
      </label>

      {children}

      {error && (
        <p className="mt-1.5 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function SelectionCard({
  selected,
  title,
  description,
  price,
  icon,
  children,
}: {
  selected: boolean
  title: string
  description: string
  price: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <label
      className={`cursor-pointer rounded-xl border p-4 transition ${
        selected
          ? "border-amber-300 bg-amber-300/10"
          : "border-cyan-300/15 bg-indigo-950/20 hover:border-cyan-300/40"
      }`}
    >
      {children}

      <span className="flex items-center gap-2 font-semibold text-white">
        <span
          className={
            selected ? "text-amber-300" : "text-cyan-300"
          }
        >
          {icon}
        </span>
        {title}
      </span>

      <span className="mt-2 block text-sm text-slate-400">
        {description}
      </span>

      <span className="mt-3 block font-semibold text-amber-300">
        {price}
      </span>
    </label>
  )
}

function PaymentCard({
  title,
  selected,
  onClick,
  icon,
}: {
  title: string
  selected: boolean
  onClick: () => void
  icon: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 font-medium transition ${
        selected
          ? "border-amber-300 bg-amber-300/10 text-amber-200"
          : "border-cyan-300/15 bg-indigo-950/20 text-slate-300 hover:border-cyan-300/40"
      }`}
    >
      {icon}
      {title}
    </button>
  )
}