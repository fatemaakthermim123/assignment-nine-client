import { authFetch, protectedMutation } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export const checkoutVerify = async (sessionId: string) => {
    const res = await protectedMutation(`${BASE_URL}/payments/checkout-verify`, "POST", { sessionId })
    return res.json()
}

export const getVendorPlan = async (vendorId: string) => {
    const res = await authFetch(`${BASE_URL}/vendors/${vendorId}/plan`)
    return res.json()
}

export const getAllTransactions = async () => {
    const res = await authFetch(`${BASE_URL}/transactions`)
    return res.json()
}