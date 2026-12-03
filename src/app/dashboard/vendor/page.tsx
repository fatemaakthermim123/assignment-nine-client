import {
  CalendarCheck,
  ClipboardCheck,
  Clock,
  Crown,
  Package,
} from "lucide-react"

import { getSession } from "@/lib/core/server"
import { getServices } from "@/lib/actions/service"
import { getBookings } from "@/lib/api/booking"
import { getVendorPlan } from "@/lib/actions/payment"

// লগইন কুকি পড়তে হয়, তাই পেজটা প্রতি রিকোয়েস্টে সার্ভারে বানানো হবে
export const instant = false

export default async function VendorOverviewPage() {
  const userSession = await getSession()
  const name = userSession?.user.name ?? "Vendor"

  const services = await getServices()
  const bookings = await getBookings()
  const { plan } = await getVendorPlan(userSession?.user.id as string)
  const isPremium = plan === "premium"

  const stats = [
    {
      label: "Total Services",
      note: "All services you have added",
      value: services.length,
      icon: Package,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Active Services",
      note: "Approved and visible to customers",
      value: services.filter((s) => s.status === "approved").length,
      icon: ClipboardCheck,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Pending Booking Requests",
      note: "Waiting for your response",
      value: bookings.filter((b) => b.status === "pending").length,
      icon: Clock,
      tone: "bg-accent/40 text-foreground",
    },
    {
      label: "Accepted Bookings",
      note: "Requests you have accepted",
      value: bookings.filter((b) => b.status === "accepted").length,
      icon: CalendarCheck,
      tone: "bg-primary/10 text-primary",
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      {/* উপরের স্বাগত অংশ */}
      <div className="rounded-2xl border border-border bg-gradient-to-r from-primary/15 via-primary/5 to-transparent p-6 sm:p-8">
        <p className="text-sm font-medium text-primary">Vendor Dashboard</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
          Welcome back, {name}
        </h1>
        <p className="mt-2 text-muted-foreground">
          Here is a quick look at your services, booking requests, and plan.
        </p>
      </div>

      {/* সংখ্যার চারটা কার্ড */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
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

      {/* বর্তমান প্ল্যান */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Crown className="size-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm text-muted-foreground">
              Current Subscription Plan
            </p>
            <p className="text-2xl font-bold">
              {isPremium ? "Premium Plan" : "Free Plan"}
            </p>
          </div>
        </div>
        <span
          className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
            isPremium
              ? "bg-primary/15 text-primary"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {isPremium ? "★ Premium Vendor" : "Up to 3 services"}
        </span>
      </div>
    </div>
  )
}