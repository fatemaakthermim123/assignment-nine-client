import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export const getSession = async () => {
    "use server";
    const session = await auth.api.getSession({
        headers: await headers()
    })
    return session;
}

export const requireRole = async (role: string) => {
    const session = await getSession()

    // লগইন না থাকলে সাইন-ইন পেজে
    if (!session) {
        redirect("/sign-in")
    }

    // রোল না থাকলে customer ধরা হয় (সাইডবারও তাই ধরে)
    const userRole = (session.user as { role?: string | null }).role ?? "customer"

    if (userRole !== role) {
        redirect("/unauthorized")
    }

    return session
}