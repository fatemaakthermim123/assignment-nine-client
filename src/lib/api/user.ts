import { auth } from "@/lib/auth"
import { headers } from "next/headers"

export type UserRow = {
    id: string
    name: string
    email: string
    role: string
    banned: boolean
    banReason: string | null
    createdAt: string
}

// সব ইউজার এনে নাম/ইমেইলে সার্চ আর রোল দিয়ে ফিল্টার
export const getUsers = async (search = "", role = ""): Promise<UserRow[]> => {
    const result = await auth.api.listUsers({
        query: {
            sortBy: "createdAt",
            sortDirection: "desc",
        },
        // অ্যাডমিনের সেশন কুকি লাগে
        headers: await headers(),
    })

    const text = search.trim().toLowerCase()

    return result.users
        .map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email,
            role: String(user.role ?? "customer"),
            banned: Boolean(user.banned),
            banReason: user.banReason ?? null,
            createdAt: new Date(user.createdAt).toISOString(),
        }))
        .filter((user) => !role || user.role === role)
        .filter(
            (user) =>
                !text ||
                user.name.toLowerCase().includes(text) ||
                user.email.toLowerCase().includes(text)
        )
}