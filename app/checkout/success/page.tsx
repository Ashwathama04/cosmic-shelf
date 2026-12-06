import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

type CheckoutSuccessPageProps = {
  searchParams: Promise<{
    order?: string | string[]
  }>
}

export default async function CheckoutSuccessPage({
  searchParams,
}: CheckoutSuccessPageProps) {
  const params = await searchParams

  const orderId = Array.isArray(params.order)
    ? params.order[0]
    : params.order

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050510] px-4 py-16 text-slate-100">
      <section className="w-full max-w-lg rounded-2xl border border-emerald-300/20 bg-slate-950/70 p-8 text-center">
        <CheckCircle2
          className="mx-auto h-16 w-16 text-emerald-400"
          aria-hidden="true"
        />

        <h1 className="mt-5 text-3xl font-bold text-white">
          Demo Order Created
        </h1>

        <p className="mt-3 text-slate-400">
          Your order information was saved locally. No real payment was
          processed.
        </p>

        {orderId ? (
          <div className="mt-5">
            <p className="text-sm text-slate-400">Order ID</p>

            <p className="mt-2 rounded-xl bg-white/5 p-3 font-mono text-amber-300">
              {orderId}
            </p>
          </div>
        ) : (
          <p className="mt-5 rounded-xl bg-white/5 p-3 text-sm text-slate-400">
            The order reference was not provided.
          </p>
        )}

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/shop"
            className="rounded-xl bg-amber-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          >
            Continue Shopping
          </Link>

          <Link
            href="/"
            className="rounded-xl border border-cyan-300/20 px-6 py-3 font-semibold text-cyan-200 transition hover:bg-cyan-300/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
          >
            Go Home
          </Link>
        </div>
      </section>
    </main>
  )
}