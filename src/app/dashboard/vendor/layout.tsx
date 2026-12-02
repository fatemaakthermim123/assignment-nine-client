import { requireRole } from "@/lib/core/server"

export const instant = false

export default async function VendorDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  await requireRole("vendor")
  return <>{children}</>
}