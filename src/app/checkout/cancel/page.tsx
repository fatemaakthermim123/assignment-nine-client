import Link from "next/link"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { XCircle } from "lucide-react"

import { getSession } from "@/lib/core/server"

export const instant = false

export default async function CheckoutCancelPage() {
    await connection()

    // লগইন না থাকলে সাইন-ইন পেজে
    const userSession = await getSession()
    if (!userSession) redirect("/sign-in")

    return (
        <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
            <section className="w-full max-w-md rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
                <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                    <XCircle className="size-8" aria-hidden="true" />
                </span>
                <h1 className="mt-6 text-2xl font-semibold">Payment canceled</h1>
                <p className="mt-3 text-muted-foreground">
                    Your payment was not completed and you have not been charged.
                    You can upgrade to Premium whenever you are ready.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <Link
                        href="/dashboard/vendor/subscription"
                        className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                        Back to Subscription
                    </Link>
                    <Link
                        href="/"
                        className="rounded-lg border border-border px-6 py-3 font-semibold transition-colors hover:bg-muted"
                    >
                        Go to Home
                    </Link>
                </div>
            </section>
        </main>
    )
}