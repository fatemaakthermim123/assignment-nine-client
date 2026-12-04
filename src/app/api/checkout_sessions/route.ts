import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { getSession } from '@/lib/core/server'

export async function POST(request: NextRequest) {
    const userSession = await getSession()

    if (!userSession) {
        return NextResponse.json({ error: 'Please sign in first' }, { status: 401 })
    }

    // শুধু ভেন্ডর Premium কিনতে পারবে
    const role = (userSession.user as { role?: string | null }).role
    if (role !== 'vendor') {
        return NextResponse.json({ error: 'Only vendors can upgrade to Premium' }, { status: 403 })
    }

    try {
        const origin = request.nextUrl.origin

        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price: process.env.STRIPE_PRICE_ID as string,
                    quantity: 1,
                },
            ],
            mode: 'payment',
            customer_email: userSession.user.email,
            metadata: {
                vendorId: userSession.user.id,
            },
            success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/checkout/cancel`,
        })

        return NextResponse.redirect(session.url as string, 303)
    } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err))
        return NextResponse.json({ error: error.message }, { status: 500 })
    }
}