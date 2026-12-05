import { redirect } from "next/navigation"
import { connection } from "next/server"

import { getSession } from "@/lib/core/server"

export const instant = false

export default async function DashboardRedirectPage() {
  await connection()

  const session = await getSession()
  if (!session) redirect("/sign-in")

  const role = (session.user as { role?: string | null }).role ?? "customer"

  if (role === "admin") redirect("/dashboard/admin")
  if (role === "vendor") redirect("/dashboard/vendor")
  redirect("/dashboard/customer")
}