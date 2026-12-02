import { requireRole } from "@/lib/core/server"

// লগইন কুকি পড়তে হয়, তাই এই অংশ প্রতি রিকোয়েস্টে সার্ভারে চলবে
export const instant = false

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  await requireRole("admin")
  return <>{children}</>
}