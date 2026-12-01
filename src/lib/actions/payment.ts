const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export const checkoutVerify = async (sessionId: string) => {
    const response = await fetch(`${BASE_URL}/payments/checkout-verify`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sessionId }),
    })

    return response.json()
}

export const getVendorPlan = async (vendorId: string) => {
    const response = await fetch(`${BASE_URL}/vendors/${vendorId}/plan`, { cache: 'no-store' })
    return response.json()
}

export const getAllTransactions = async () => {
    const response = await fetch(`${BASE_URL}/transactions`, { cache: 'no-store' })
    return response.json()
}