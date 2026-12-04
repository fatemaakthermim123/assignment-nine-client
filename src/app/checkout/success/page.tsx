import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { connection } from "next/server"
import { CheckCircle2 } from "lucide-react"

import { stripe } from "@/lib/stripe"
import { getSession } from "@/lib/core/server"

export const instant = false

export default async function CheckoutSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ session_id?: string }>
}) {
    await connection()

    // লগইন না থাকলে সাইন-ইন পেজে
    const userSession = await getSession()
    if (!userSession) redirect("/sign-in")

    const { session_id } = await searchParams
    if (!session_id) notFound()

    const session = await stripe.checkout.sessions.retrieve(session_id).catch(() => null)
    if (!session) notFound()

    // এই পেমেন্ট যে ভেন্ডর করেছে শুধু সেই এই পেজ দেখতে পারবে
    if (session.metadata?.vendorId !== userSession.user.id) notFound()

    if (session.payment_status !== "paid") redirect("/checkout/cancel")

    const amount = (session.amount_total ?? 0).toLocaleString("en-US", {
        style: "currency",
        currency: session.currency || "usd",
    })

    return (
        <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
            <section className="w-full max-w-md rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
                <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <CheckCircle2 className="size-8" aria-hidden="true" />
                </span>
                <h1 className="mt-6 text-2xl font-semibold">Payment successful</h1>
                <p className="mt-3 text-muted-foreground">
                    We received your payment of {amount}. Your Premium plan is
                    activated as soon as Stripe confirms it, usually within a few
                    seconds.
                </p>
                <Link
                    href="/dashboard/vendor/subscription"
                    className="mt-8 inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                    Go to Subscription
                </Link>
            </section>
        </main>
    )
}