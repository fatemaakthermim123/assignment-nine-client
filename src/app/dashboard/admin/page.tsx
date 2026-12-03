import { Clock, Package, Receipt, Store, User, Users } from "lucide-react"

import { getUsers } from "@/lib/api/user"
import { getAllServices } from "@/lib/actions/service"
import { getAllTransactions } from "@/lib/actions/payment"

// অ্যাডমিনের কুকি পড়তে হয়, তাই পেজটা প্রতি রিকোয়েস্টে সার্ভারে বানানো হবে
export const instant = false

export default async function AdminOverviewPage() {
  const [users, services, transactions] = await Promise.all([
    getUsers(),
    getAllServices(),
    getAllTransactions(),
  ])

  const stats = [
    {
      label: "Total Registered Users",
      note: "Everyone who has signed up",
      value: users.length,
      icon: Users,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Total Vendors",
      note: "Accounts offering services",
      value: users.filter((u) => u.role === "vendor").length,
      icon: Store,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Total Customers",
      note: "Accounts booking services",
      value: users.filter((u) => u.role === "customer").length,
      icon: User,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Total Services",
      note: "Added by all vendors",
      value: services.length,
      icon: Package,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Pending Services",
      note: "Waiting for admin approval",
      value: services.filter((s) => s.status === "pending").length,
      icon: Clock,
      tone: "bg-accent/40 text-foreground",
    },
    {
      label: "Total Transactions",
      note: "Premium payments received",
      value: Array.isArray(transactions) ? transactions.length : 0,
      icon: Receipt,
      tone: "bg-primary/10 text-primary",
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      {/* উপরের স্বাগত অংশ */}
      <div className="rounded-2xl border border-border bg-gradient-to-r from-primary/15 via-primary/5 to-transparent p-6 sm:p-8">
        <p className="text-sm font-medium text-primary">Admin Dashboard</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">Overview</h1>
        <p className="mt-2 text-muted-foreground">
          A quick look at users, services, and payments across WedPlan.
        </p>
      </div>

      {/* সংখ্যার ছয়টা কার্ড */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <span
              className={`flex size-11 items-center justify-center rounded-xl ${stat.tone}`}
            >
              <stat.icon className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="mt-1 text-sm font-medium">{stat.label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{stat.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
