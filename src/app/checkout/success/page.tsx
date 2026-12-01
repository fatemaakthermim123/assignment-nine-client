import { redirect, notFound } from "next/navigation"
import Link from "next/link"
import { stripe } from "@/lib/stripe"
import { checkoutVerify } from "@/lib/actions/payment"

export default async function CheckoutSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ session_id?: string }>
}) {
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
        <main className="flex min-h-screen items-center justify-center bg-[#FFF8F3] px-4">
            <section className="w-full max-w-md rounded-2xl bg-white p-10 text-center shadow-lg">
                <h1 className="text-2xl font-semibold text-[#3D2431]">
                    Welcome to WedPlan Premium
                </h1>
                <p className="mt-4 text-[#7A6270]">
                    Your payment of {amount} was received. You can now add unlimited services.
                </p>
                <Link
                    href="/dashboard/vendor/services"
                    className="mt-8 inline-block rounded-lg bg-[#A94F6D] px-6 py-3 font-semibold text-white"
                >
                    Go to My Services
                </Link>
            </section>
        </main>
    )
}