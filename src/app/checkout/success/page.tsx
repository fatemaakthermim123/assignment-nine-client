import { redirect, notFound } from "next/navigation"
import { connection } from "next/server"
import Link from "next/link"

import { stripe } from "@/lib/stripe"
import { getSession } from "@/lib/core/server"
import { checkoutVerify } from "@/lib/actions/payment"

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

    const session = await stripe.checkout.sessions.retrieve(session_id)

    if (session.status !== "complete" || session.payment_status !== "paid") {
        return redirect("/dashboard/vendor/subscription?canceled=1")
    }

    await checkoutVerify(session_id)

    const amount = (session.amount_total ?? 0).toLocaleString("en-US", {
        style: "currency",
        currency: session.currency || "usd",
    })

    return (
        <main className="flex min-h-screen items-center justify-center bg-background px-4">
            <section className="w-full max-w-md rounded-2xl border border-border bg-card p-10 text-center">
                <h1 className="text-2xl font-semibold">
                    Welcome to WedPlan Premium
                </h1>
                <p className="mt-4 text-muted-foreground">
                    Your payment of {amount} was received. You can now add unlimited services.
                </p>
                <Link
                    href="/dashboard/vendor/services"
                    className="mt-8 inline-block rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                    Go to My Services
                </Link>
            </section>
        </main>
    )
}