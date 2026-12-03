import { CheckCircle2, ClipboardList, Clock, XCircle } from "lucide-react"

import { getSession } from "@/lib/core/server"
import { getBookings } from "@/lib/api/booking"

// লগইন কুকি পড়তে হয়, তাই পেজটা প্রতি রিকোয়েস্টে সার্ভারে বানানো হবে
export const instant = false

export default async function CustomerOverviewPage() {
  const userSession = await getSession()
  const name = userSession?.user.name ?? "there"

  // সার্ভার টোকেন থেকে কাস্টমার চিনে শুধু তার নিজের বুকিং পাঠায়
  const bookings = await getBookings()

  const stats = [
    {
      label: "Total Booking Requests",
      note: "All requests you have sent",
      value: bookings.length,
      icon: ClipboardList,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Pending Bookings",
      note: "Waiting for the vendor",
      value: bookings.filter((b) => b.status === "pending").length,
      icon: Clock,
      tone: "bg-accent/40 text-foreground",
    },
    {
      label: "Accepted Bookings",
      note: "Confirmed by vendors",
      value: bookings.filter((b) => b.status === "accepted").length,
      icon: CheckCircle2,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Rejected Bookings",
      note: "Declined by vendors",
      value: bookings.filter((b) => b.status === "rejected").length,
      icon: XCircle,
      tone: "bg-destructive/10 text-destructive",
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      {/* উপরের স্বাগত অংশ */}
      <div className="rounded-2xl border border-border bg-gradient-to-r from-primary/15 via-primary/5 to-transparent p-6 sm:p-8">
        <p className="text-sm font-medium text-primary">Customer Dashboard</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
          Welcome back, {name}
        </h1>
        <p className="mt-2 text-muted-foreground">
          Here is a quick look at your booking requests.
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
    </div>
  )
}
