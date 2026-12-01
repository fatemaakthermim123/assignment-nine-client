import { getSession } from "@/lib/core/server"
import { getVendorPlan } from "@/lib/actions/payment"
import { stripe } from "@/lib/stripe"

// Premium Badge (এই ফাইলের ভিতরেই)
function PremiumBadge() {
    return (
        <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
            ★ Premium Vendor
        </span>
    )
}

const PLANS = [
    {
        key: "free",
        name: "Free Plan",
        features: [
            "Maximum 3 Active Services",
            "Basic Vendor Dashboard",
            "Booking Request Management",
        ],
    },
    {
        key: "premium",
        name: "Premium Plan",
        features: [
            "Unlimited Active Services",
            "Premium Vendor Badge",
            "All Free Plan Features",
        ],
    },
]

export default async function SubscriptionPage({
    searchParams,
}: {
    searchParams: Promise<{ canceled?: string; upgrade?: string }>
}) {
    const { canceled, upgrade } = await searchParams

    const userSession = await getSession()
    const { plan } = await getVendorPlan(userSession?.user.id as string)
    const isPremium = plan === "premium"

    // Stripe থেকে Premium-এর আসল দাম আনা (দাম Stripe-এ যা, পেজেও তাই)
    let premiumPrice = "—"
    try {
        const price = await stripe.prices.retrieve(process.env.STRIPE_PRICE_ID as string)
        const amount = ((price.unit_amount ?? 0) / 100).toLocaleString("en-US")
        premiumPrice =
            price.currency === "bdt"
                ? `৳${amount}`
                : `${amount} ${price.currency.toUpperCase()}`
    } catch {
        // Price ID ভুল বা env না থাকলে "—" দেখাবে, পেজ ভাঙবে না
    }

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="flex items-center gap-3 text-2xl font-semibold">
                    Subscription {isPremium && <PremiumBadge />}
                </h1>
                <p className="text-muted-foreground">
                    Choose the plan that fits your business.
                </p>
            </div>

            {upgrade && !isPremium && (
                <p className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-primary">
                    The Free plan allows a maximum of 3 services. Upgrade to Premium to add more.
                </p>
            )}

            {canceled && (
                <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    Payment canceled. You can upgrade whenever you are ready.
                </p>
            )}

            <div className="grid gap-6 md:grid-cols-2">
                {PLANS.map((p) => {
                    const isCurrent = p.key === (isPremium ? "premium" : "free")
                    const priceText = p.key === "premium" ? premiumPrice : "৳0"

                    return (
                        <section
                            key={p.key}
                            className="rounded-2xl border border-border bg-card p-8"
                        >
                            <h2 className="text-lg font-semibold">{p.name}</h2>
                            <p className="mt-2 text-3xl font-bold text-primary">{priceText}</p>

                            <ul className="mt-6 space-y-3">
                                {p.features.map((f) => (
                                    <li key={f}>✓ {f}</li>
                                ))}
                            </ul>

                            {isCurrent && (
                                <p className="mt-8 rounded-lg bg-primary/15 py-3 text-center font-semibold text-primary">
                                    Current plan
                                </p>
                            )}

                            {p.key === "premium" && !isPremium && (
                                <form action="/api/checkout_sessions" method="POST">
                                    <button
                                        type="submit"
                                        className="mt-8 w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                                    >
                                        Upgrade to Premium
                                    </button>
                                </form>
                            )}
                        </section>
                    )
                })}
            </div>
        </div>
    )
}