"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { CheckCircle2 } from "lucide-react"

function CheckoutSuccessContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("order")

  return (
    <section className="w-full max-w-lg rounded-2xl border border-emerald-300/20 bg-slate-950/70 p-8 text-center">
      <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-400" />

      <h1 className="mt-5 text-3xl font-bold text-white">
        Demo Order Created
      </h1>

      <p className="mt-3 text-slate-400">
        Your order information was saved locally. No real payment was
        processed.
      </p>

      {orderId && (
        <p className="mt-5 rounded-xl bg-white/5 p-3 font-mono text-amber-300">
          {orderId}
        </p>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/shop"
          className="rounded-xl bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-200"
        >
          Continue Shopping
        </Link>

        <Link
          href="/"
          className="rounded-xl border border-cyan-300/20 px-6 py-3 font-semibold text-cyan-200 transition hover:bg-cyan-300/10"
        >
          Go Home
        </Link>
      </div>
    </section>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050510] px-4 text-slate-100">
      <Suspense fallback={<div className="text-slate-400">Loading order details...</div>}>
        <CheckoutSuccessContent />
      </Suspense>
    </main>
  )
}
