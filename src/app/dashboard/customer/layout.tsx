import { requireRole } from "@/lib/core/server"

export const instant = false

export default async function CustomerDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  await requireRole("customer")
  return <>{children}</>
}