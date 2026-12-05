import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export const getSession = async () => {
    "use server";
    try {
        const session = await auth.api.getSession({
            headers: await headers(),
        })
        return session;
    } catch (error) {
        console.error("Failed to get session:", error)
        return null;
    }
}

export const getToken = async () => {
    "use server";
    let token: string | undefined

    try {
        const result = await auth.api.getToken({
            headers: await headers(),
        })
        token = result?.token
    } catch (error) {
        console.error("Failed to get token:", error)
        token = undefined
    }

    if (!token) {
        redirect("/sign-in")
    }
    return token
}

export const authFetch = async (api: string) => {
    const token = await getToken();
    const res = await fetch(api, {
        cache: "no-store",
        headers: {
            authorization: `Bearer ${token}`,
        },
    })
    if (res.status === 401) {
        redirect("/sign-in");
    }
    return res;
}

export const protectedMutation = async (
    api: string,
    method: string,
    data?: unknown,
) => {
    const token = await getToken();
    const res = await fetch(api, {
        method,
        headers: {
            "content-type": "application/json",
            authorization: `Bearer ${token}`,
        },
        body: data ? JSON.stringify(data) : null,
    })
    if (res.status === 401) {
        redirect("/sign-in");
    }
    return res;
}

export const requireRole = async (role: string) => {
    const session = await getSession()

    if (!session) {
        redirect("/sign-in")
    }

    const userRole = (session.user as { role?: string | null }).role ?? "customer"

    if (userRole !== role) {
        redirect("/unauthorized")
    }

    return session
}





// import { auth } from "@/lib/auth"
// import { headers } from "next/headers"
// import { redirect } from "next/navigation"

// export const getSession = async () => {
//     "use server";
//     const session = await auth.api.getSession({
//         headers: await headers()
//     })
//     return session;
// }

// export const getToken = async () => {
//     let token: string | undefined

//     try {
//         const result = await auth.api.getToken({
//             headers: await headers(),
//         })
//         token = result?.token
//     } catch {
//         token = undefined
//     }

//     if (!token) {
//         redirect("/sign-in")
//     }
//     return token
// }

// export const authFetch = async (api: string) => {
//     const token = await getToken();
//     const res = await fetch(api, {
//         cache: "no-store",
//         headers: {
//             authorization: `Bearer ${token}`
//         }
//     })
//     if (res.status === 401) {
//         redirect("/sign-in");
//     }
//     return res;
// }

// export const protectedMutation = async (api: string, method: string, data?: unknown) => {
//     const token = await getToken();
//     const res = await fetch(api, {
//         method: method,
//         headers: {
//             'content-type': 'application/json',
//             authorization: `Bearer ${token}`
//         },
//         body: data ? JSON.stringify(data) : null
//     })
//     if (res.status === 401) {
//         redirect("/sign-in");
//     }
//     return res;
// }

// export const requireRole = async (role: string) => {
//     const session = await getSession()

//     if (!session) {
//         redirect("/sign-in")
//     }

//     const userRole = (session.user as { role?: string | null }).role ?? "customer"

//     if (userRole !== role) {
//         redirect("/unauthorized")
//     }

//     return session
// }